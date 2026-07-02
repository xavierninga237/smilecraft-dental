"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1150);
    return () => clearTimeout(t);
  }, []);
  return (
    <div id="loader" className={done ? "done" : undefined} aria-hidden>
      <Image className="mk" src="/images/logos/logo-mark.png" alt="" width={96} height={96} priority />
      <div className="bar"><i /></div>
    </div>
  );
}
