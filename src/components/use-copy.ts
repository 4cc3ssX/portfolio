import { useState } from "react";

/** [copied, copy]: `copied` stays true for two seconds after a successful copy. */
export function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // Permission denied: leave the label alone rather than lie.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return [copied, copy] as const;
}
