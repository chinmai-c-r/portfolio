"use client";

import { useEffect, useState } from "react";

const Typewriter = ({ words }: { words: string[] }) => {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setTxt(word.slice(0, txt.length + 1));
          if (txt.length + 1 === word.length) setTimeout(() => setDel(true), 1200);
        } else {
          setTxt(word.slice(0, txt.length - 1));
          if (txt.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % words.length);
          }
        }
      },
      del ? 35 : 70
    );
    return () => clearTimeout(t);
  }, [txt, del, i, words]);

  return (
    <span className="text-primary">
      {txt}
      <span className="animate-pulse">▍</span>
    </span>
  );
};

export default Typewriter;
