import { useEffect, useState } from "react";

export function Typewriter({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length] || "";
    const timeout = setTimeout(() => {
      setText((current) => (deleting ? word.slice(0, current.length - 1) : word.slice(0, current.length + 1)));
      if (!deleting && text === word) setDeleting(true);
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => value + 1);
      }
    }, deleting ? 40 : 70);
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return <span className={className}>{text}<span className="caret">|</span></span>;
}
