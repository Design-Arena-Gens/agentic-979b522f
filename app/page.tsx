import dynamic from "next/dynamic";
import styles from "./page.module.css";

const RunwayScene = dynamic(() => import("../components/RunwayScene"), {
  ssr: false
});

export default function Home() {
  return (
    <main className={styles.main}>
      <div className="canvas-wrapper">
        <RunwayScene />
        <div className="overlay">
          <header>
            <h1>Field Parka Capsule</h1>
            <p>
              Technical field parka ensemble with reinforced weather shell and tailored cargo
              trouser. Crafted to showcase modern alpine utility with studio-grade lighting and
              cinematic runway motion.
            </p>
          </header>
          <footer>
            <span>High Poly Silhouette</span>
            <span>2K Procedural Textiles</span>
            <span>Runway Animation</span>
          </footer>
        </div>
      </div>
    </main>
  );
}
