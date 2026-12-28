import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/content";
import { useMedia } from "@/hooks/use-media";

const Projects = () => {
  const [shown, setShown] = useState<string | null>(null);
  const canHover = useMedia("(hover: hover) and (min-width: 900px) and (prefers-reduced-motion: no-preference)");
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 28 });
  const y = useSpring(my, { stiffness: 260, damping: 28 });

  return (
    <section
      id="projects"
      className="band projects"
      onPointerMove={(e) => { mx.set(e.clientX + 24); my.set(e.clientY - 120); }}
    >
      <div className="split-head">
        <h2>Things I built because I was curious</h2>
        <p className="lead">Eight side projects, from a robot you steer by hand to an AI that interviews you.</p>
      </div>
      <ul onPointerLeave={() => setShown(null)}>
        {projects.map((p) => (
          <li key={p.name} onPointerEnter={() => setShown(p.image ?? null)}>
            <h3><a href={p.links[0].href} target="_blank" rel="noopener noreferrer">{p.name}</a></h3>
            <div>
              <p>{p.text}</p>
              <p className="project-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${l.label}: ${p.name}`}>{l.label}</a>
                ))}
              </p>
            </div>
            <p className="project-meta">{p.kind}<br />{p.year}</p>
            {!canHover && p.image && <img src={p.image} alt="" loading="lazy" />}
          </li>
        ))}
      </ul>
      {canHover && (
        <AnimatePresence>
          {shown && (
            <motion.img
              key={shown}
              src={shown}
              alt=""
              className="peek"
              style={{ x, y }}
              initial={{ scale: 0, rotate: -12 }}
              animate={{ scale: 1, rotate: 4 }}
              exit={{ scale: 0, rotate: 12 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            />
          )}
        </AnimatePresence>
      )}
    </section>
  );
};

export default Projects;
