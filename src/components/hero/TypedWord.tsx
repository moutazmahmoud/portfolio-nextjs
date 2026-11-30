"use client";

import { useEffect, useState } from "react";
import { REDUCED_MOTION, useMediaQuery } from "../ui/useMediaQuery";

/**
 * Types and deletes a rotating list of words with a blinking caret.
 * With reduced motion it simply swaps whole words every few seconds.
 * The longest word is rendered invisibly underneath so the line never jumps.
 */
export default function TypedWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);
  const reduced = useMediaQuery(REDUCED_MOTION);

  useEffect(() => {
    const word = words[index];
    if (reduced) {
      const t = setTimeout(() => {
        const next = (index + 1) % words.length;
        setIndex(next);
        setLength(words[next].length);
      }, 2600);
      return () => clearTimeout(t);
    }

    let delay = deleting ? 45 : 85;
    if (!deleting && length === word.length) delay = 1800; // pause on full word
    if (deleting && length === 0) delay = 300;

    const t = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [index, length, deleting, reduced, words]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");
  const shown = Array.from(words[index]).slice(0, length).join("");

  return (
    <span className="inline-grid align-bottom">
      <span aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {longest}
      </span>
      <span className="col-start-1 row-start-1 whitespace-nowrap text-start">
        <span className="text-gradient">{shown}</span>
        <span
          aria-hidden
          className="caret ms-1 inline-block w-[3px] translate-y-[0.1em] rounded-full bg-[#c084fc] align-baseline"
          style={{ height: "0.9em" }}
        />
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
