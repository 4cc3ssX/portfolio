import {
  BufferAttribute,
  CatmullRomCurve3,
  CircleGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  OrthographicCamera,
  PMREMGenerator,
  RingGeometry,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGPURenderer,
} from "three/webgpu";

/** The canvas hangs over the viewport by this share above and below. */
const OVERSCAN = 0.25;
const SIDES = 48;
/** Half the opening of a ring light, in radians. */
const GAP = 1;

/** Lets the browser scroll and paint between steps of the setup. */
const pause = () => new Promise((resolve) => setTimeout(resolve));

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** One smooth run of a path. Sharp corners start a new run, capped by a ball. */
class Run {
  readonly group = new Group();
  private readonly tube: Mesh<TubeGeometry>;
  private readonly head: Mesh;

  constructor(
    readonly points: Vector3[],
    radius: number,
    ball: SphereGeometry,
    material: MeshPhysicalMaterial
  ) {
    // Loops such as a zero need matching tangents where they meet.
    const closed = points[0].distanceTo(points[points.length - 1]) < radius * 0.01;
    const curve = new CatmullRomCurve3(closed ? points.slice(0, -1) : points, closed);
    curve.arcLengthDivisions = points.length * 2;
    this.tube = new Mesh(
      new TubeGeometry(curve, points.length - 1, radius, SIDES, closed),
      material
    );
    const tail = new Mesh(ball, material);
    this.head = new Mesh(ball, material);
    for (const cap of [tail, this.head]) cap.scale.setScalar(radius);
    tail.position.copy(points[0]);
    this.group.add(this.tube, tail, this.head);
  }

  /** Shows the first `amount` (0 to 1) of the run. */
  draw(amount: number) {
    const at = clamp(amount) * (this.points.length - 1);
    const segment = Math.floor(at);
    this.group.visible = at > 0;
    this.tube.geometry.setDrawRange(0, segment * SIDES * 6);
    const next = this.points[Math.min(segment + 1, this.points.length - 1)];
    this.head.position.lerpVectors(this.points[segment], next, at - segment);
  }

  dispose() {
    this.tube.geometry.dispose();
  }
}

/** Samples an SVG path evenly and splits it where it moves or turns sharply. */
function split(d: string, spacing: number, centre: { x: number; y: number }) {
  const runs: Vector3[][] = [];
  for (const part of d.match(/M[^M]+/g) ?? []) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", part);
    const length = path.getTotalLength();
    const count = Math.max(4, Math.ceil(length / spacing));
    const points = Array.from({ length: count + 1 }, (_, i) => {
      const { x, y } = path.getPointAtLength((i / count) * length);
      return new Vector3(x - centre.x, centre.y - y, 0);
    });

    let from = 0;
    const before = new Vector3();
    const after = new Vector3();
    for (let i = 1; i < count; i++) {
      before.subVectors(points[i], points[i - 1]);
      after.subVectors(points[i + 1], points[i]);
      if (before.angleTo(after) > 0.6) {
        runs.push(points.slice(from, i + 1));
        from = i;
      }
    }
    runs.push(points.slice(from));
  }
  return runs.filter((points) => points.length > 1);
}

/** The 3D twin of one <svg data-stage>. */
class Twin {
  readonly group = new Group();
  private readonly runs: Run[];
  private readonly view: DOMRect;
  /** How much shows now, 0 to 1. Eases towards what the scroll position asks for. */
  private shown: number;

  constructor(
    readonly svg: SVGSVGElement,
    ball: SphereGeometry,
    material: MeshPhysicalMaterial
  ) {
    this.view = svg.viewBox.baseVal as unknown as DOMRect;
    const { x, y, width, height } = this.view;
    const centre = { x: x + width / 2, y: y + height / 2 };
    this.runs = [...svg.querySelectorAll<SVGGElement>("[data-tube]")].flatMap((tube) => {
      const radius = Number(tube.dataset.tube) / 2;
      const d = tube.querySelector("path")?.getAttribute("d") ?? "";
      return split(d, radius * 0.18, centre).map(
        (points) => new Run(points, radius, ball, material)
      );
    });
    this.group.add(...this.runs.map((run) => run.group));
    this.shown = this.goal(svg.getBoundingClientRect());
  }

  /** How much should show at this scroll position. */
  private goal(box: DOMRect) {
    switch (this.svg.dataset.stage) {
      case "grow": {
        // Follow a line four fifths down the window, as far as the path has
        // descended. Level stretches cost no scrolling: they sweep in by easing.
        const line = ((innerHeight * 0.8 - box.top) / box.height) * this.view.height;
        const top = this.view.height / 2;
        const { points } = this.runs[0];
        const passed = points.findIndex((point) => top - point.y > line + 1);
        const reached = passed < 0 ? 1 : Math.max(0, passed - 1) / (points.length - 1);
        const limit = Number(getComputedStyle(this.svg).getPropertyValue("--grow") || 1);
        return Math.min(reached, limit);
      }
      case "write":
        return clamp((innerHeight * 0.95 - box.top) / box.height);
      default:
        return 1;
    }
  }

  /** Moves to where the SVG is now. Returns whether it is still easing. */
  update(ease: number, pointer: { x: number; y: number }, canvas: { top: number; height: number }) {
    const box = this.svg.getBoundingClientRect();
    const goal = this.goal(box);
    this.shown += (goal - this.shown) * ease;
    const moving = Math.abs(goal - this.shown) > 0.0004;
    if (!moving) this.shown = goal;

    const top = box.top - canvas.top;
    this.group.visible = box.width > 0 && top < canvas.height && top + box.height > 0;
    if (!this.group.visible) return moving;

    const scale = box.width / this.view.width;
    this.group.scale.setScalar(scale);
    this.group.position.set(box.left + box.width / 2, -(top + box.height / 2), 0);

    const { stage } = this.svg.dataset;
    if (stage === "turn") {
      const away = clamp(scrollY / innerHeight, 0, 1.2);
      this.group.rotation.set(pointer.y * 0.4 - away * 0.45, pointer.x * 0.6 + away * 0.9, 0);
    } else if (stage === "write") {
      this.group.rotation.set((1 - this.shown) * -0.9 + pointer.y * 0.2, pointer.x * 0.25, 0);
    }

    this.runs.forEach((run, i) => {
      // Letters start one after another and finish together.
      const wait = stage === "write" ? (i / this.runs.length) * 0.6 : 0;
      run.draw((this.shown - wait) / (1 - wait));
    });
    return moving;
  }

  dispose() {
    this.runs.forEach((run) => run.dispose());
  }
}

/**
 * Lights that reproduce the drawing's highlights on a real tube.
 *
 * The drawing offsets its bright line diagonally by a fixed amount, whatever way
 * the tube runs. On a round tube the reflections that do that lie on a circle
 * which touches the line of sight, so each line is a ring light, tilted off
 * centre by its own angular radius. The ring is open where it meets the line of
 * sight; closed, it would draw a second line down the middle of every tube.
 */
function studio(renderer: WebGPURenderer) {
  const room = new Scene();
  const ring = (offset: number, thickness: number, level: number, colour: number) => {
    // `offset` is how far the line sits from the middle, in tube radii.
    const angle = Math.asin(Math.min(1, Math.abs(offset) * Math.SQRT2));
    const reach = Math.tan(angle) * 10;
    const material = new MeshBasicMaterial({ color: colour });
    material.color.multiplyScalar(level);
    const light = new Mesh(
      new RingGeometry(
        reach - thickness / 2,
        reach + thickness / 2,
        96,
        1,
        GAP,
        Math.PI * 2 - GAP * 2
      ),
      material
    );
    const side = (Math.sin(angle) / Math.SQRT2) * Math.sign(offset) * 10;
    light.position.set(side, -side, Math.cos(angle) * 10);
    light.lookAt(0, 0, 0);
    light.updateMatrixWorld();
    const sight = light.worldToLocal(new Vector3(0, 0, 10));
    light.rotateZ(Math.atan2(sight.y, sight.x));
    room.add(light);
  };
  ring(-2.7 / 8, 2.6, 24, 0xffffff);
  ring(3.9 / 8, 1.4, 5, 0xbfcbd3);

  // A light from the front gives the body its round shading. It fades to black
  // at the rim, so its own reflection has no edge.
  const disc = new CircleGeometry(13, 64);
  const shade = new Float32Array(disc.attributes.position.count * 3);
  shade.set([1.5, 1.65, 1.75]); // The first vertex is the centre.
  disc.setAttribute("color", new BufferAttribute(shade, 3));
  const front = new Mesh(disc, new MeshBasicMaterial({ vertexColors: true }));
  front.position.set(-3, 3, 12);
  front.lookAt(0, 0, 0);
  room.add(front);

  const generator = new PMREMGenerator(renderer);
  const { texture } = generator.fromScene(room, 0.01);
  generator.dispose();
  return texture;
}

export async function mountStage(container: HTMLElement) {
  // Uses WebGPU, or WebGL 2 where that is missing.
  const renderer = new WebGPURenderer({ alpha: true, antialias: true });
  await renderer.init();
  await pause();

  const scene = new Scene();
  scene.environment = studio(renderer);
  const camera = new OrthographicCamera(0, 1, 0, -1, 1, 6000);
  camera.position.z = 3000;

  const ball = new SphereGeometry(1, SIDES, SIDES / 2);
  const material = new MeshPhysicalMaterial({
    color: 0x171e23,
    roughness: 0.6,
    specularIntensity: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
  });

  const root = document.documentElement;
  const canvas = renderer.domElement;
  canvas.style.position = "absolute";
  container.append(canvas);

  await pause();

  const twins = new Map<SVGSVGElement, Twin>();
  const pointer = { x: 0, y: 0 };
  const pointerGoal = { x: 0, y: 0 };
  let height = 0;
  let request = 0;
  let last = 0;

  const add = (svg: SVGSVGElement) => {
    const twin = new Twin(svg, ball, material);
    twins.set(svg, twin);
    scene.add(twin.group);
  };
  /** Pages change without a reload, so match the SVGs on the page every frame. */
  const sync = () => {
    for (const [svg, twin] of twins) {
      if (svg.isConnected) continue;
      scene.remove(twin.group);
      twin.dispose();
      twins.delete(svg);
    }
    for (const svg of document.querySelectorAll<SVGSVGElement>("svg[data-stage]")) {
      if (!twins.has(svg)) add(svg);
    }
  };

  const frame = (now: number) => {
    request = 0;
    const ease = 1 - Math.exp(-Math.min(now - last, 50) / 160);
    last = now;
    sync();

    pointer.x += (pointerGoal.x - pointer.x) * ease;
    pointer.y += (pointerGoal.y - pointer.y) * ease;
    let moving = Math.abs(pointerGoal.x - pointer.x) + Math.abs(pointerGoal.y - pointer.y) > 0.001;

    const top = -innerHeight * OVERSCAN;
    for (const twin of twins.values()) {
      moving = twin.update(ease, pointer, { top, height }) || moving;
    }
    // The canvas scrolls with the page and is put back here each frame, so the
    // tubes never trail the content they belong to.
    canvas.style.transform = `translateY(${scrollY + top}px)`;
    // Reflections slide along the tubes with the scroll and the pointer.
    scene.environmentRotation.set(
      Math.sin(scrollY / 900) * 0.14 + pointer.y * 0.2,
      pointer.x * 0.4,
      0
    );
    renderer.render(scene, camera);
    if (moving) schedule();
  };
  const schedule = () => {
    request ||= requestAnimationFrame(frame);
  };

  const resize = () => {
    const width = root.clientWidth;
    height = Math.round(innerHeight * (1 + OVERSCAN * 2));
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height);
    camera.right = width;
    camera.bottom = -height;
    camera.updateProjectionMatrix();
    schedule();
  };
  const point = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointerGoal.x = event.clientX / innerWidth - 0.5;
    pointerGoal.y = event.clientY / innerHeight - 0.5;
    schedule();
  };

  const stop = () => {
    cancelAnimationFrame(request);
    delete root.dataset.stage;
    removeEventListener("scroll", schedule);
    removeEventListener("resize", resize);
    removeEventListener("pointermove", point);
    content.disconnect();
    canvas.remove();
    twins.forEach((twin) => twin.dispose());
    ball.dispose();
    material.dispose();
    scene.environment?.dispose();
    renderer.dispose();
  };

  // The first scroll starts all this, so it must not hold that scroll up.
  for (const svg of document.querySelectorAll<SVGSVGElement>("svg[data-stage]")) {
    add(svg);
    await pause();
  }
  await renderer.compileAsync(scene, camera);

  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", resize);
  addEventListener("pointermove", point, { passive: true });
  // Navigation, menus and filters all change the height of the page.
  const content = new ResizeObserver(schedule);
  content.observe(document.body);
  renderer.onDeviceLost = stop;

  resize();
  cancelAnimationFrame(request);
  frame(performance.now());
  root.dataset.stage = "live";
  return stop;
}
