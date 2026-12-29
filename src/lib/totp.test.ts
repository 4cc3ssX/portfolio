import { expect, test } from "bun:test";
import { totp } from "./totp";

// RFC 6238, appendix B. The secret is "12345678901234567890" in base32.
const SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";

test.each([
  [59, "94287082"],
  [1111111109, "07081804"],
  [1111111111, "14050471"],
  [1234567890, "89005924"],
  [2000000000, "69279037"],
  [20000000000, "65353130"],
])("matches RFC 6238 at %d", async (time, code) => {
  expect(await totp(SECRET, time, 8)).toBe(code);
});
