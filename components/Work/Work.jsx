import Image from "next/image";
import styles from "./Work.module.css";

const PROJECTS = [
  {
    id: "website-builder",
    category: "Generative AI",
    title: "AI Website Builder",
    description: "Turn a natural-language prompt into a website, then edit the generated page in a live visual preview.",
    detail: "I built the React editor, integrated the Gemini API, and connected the preview iframe to the editor using postMessage so users can select and edit text in the page.",
    stack: ["React", "Node.js", "Gemini API"],
    image: "/images/experience-bg.jpg.png",
  },
  {
    id: "search-engine",
    category: "Information retrieval",
    title: "Mini Search Engine",
    description: "A search backend with an inverted index, text normalization, and relevance ranking built from first principles.",
    detail: "Documents are indexed as they are written. Queries use the same tokenization and stop-word filtering pipeline, then rank matching documents by term frequency.",
    stack: ["React", "Express.js", "Inverted index"],
    image: "/images/project-search-engine.jpg",
  },
  {
    id: "genignite",
    category: "Hackathon",
    title: "GenIgnite Hackathon",
    description: "Built and demoed an AI website builder in 24 hours, covering the frontend, API integration, and live preview.",
    detail: "I took the project from idea to a working demo as part of a rapid-prototyping team.",
    stack: ["React", "Gemini API", "Rapid prototyping"],
    image: "/images/project-hackathon.jpg",
  },
];

export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className={styles.inner}>
        <div className={styles.headingRow}>
          <div>
            <p className={styles.eyebrow}>Portfolio</p>
            <h2 id="work-title">Selected work</h2>
          </div>
          <a href="https://github.com/MohdAdil-02">GitHub profile</a>
        </div>

        <div className={styles.grid}>
          {PROJECTS.map((project) => (
            <article key={project.id} id={project.id} className={styles.card}>
              <div className={styles.art}>
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 92vw, (max-width: 1300px) 46vw, 600px"
                />
              </div>

              <div className={styles.body}>
                <p className={styles.category}>{project.category}</p>
                <h3>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <ul className={styles.stack} aria-label="Technologies">
                  {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <details className={styles.details}>
                  <summary>Implementation details</summary>
                  <p>{project.detail}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
