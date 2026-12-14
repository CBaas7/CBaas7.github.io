"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import styles from "./design.module.css";

const Scene = dynamic(() => import("@/components/ContainerScene"), { ssr: false });

export default function ContainerStudy() {
  const view = useRef<HTMLDivElement>(null);
  const progress = useRef(0.94);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(view.current!);
    return () => observer.disconnect();
  }, []);

  return <div ref={view} className={styles.model} role="img" aria-label="Zeecontainer met geopende deuren">
    {visible && !failed ? <Scene still progressRef={progress} onError={() => setFailed(true)} /> :
      <div className="container-fallback"><div className="container-fallback-side"/><div className="container-fallback-door"/></div>}
  </div>;
}
