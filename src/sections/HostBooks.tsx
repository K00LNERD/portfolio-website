import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { agentSteps, hostbooksWork } from "@/content";

const HostBooks = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(agentSteps.length - 1, Math.max(0, Math.floor(v * agentSteps.length)))),
  );
  const shot = agentSteps[active];

  return (
    <section id="hostbooks" className="band cobalt">
      <div className="split-head">
        <h2>HostBooks: an agent that does the prospecting</h2>
        <p className="lead">
          Selling an ERP starts with finding the companies that need one. I built an AI agent that does the
          first pass. I'm a product manager there, May 2026 to now.
        </p>
      </div>

      <div className="story" ref={ref}>
        <div className="story-steps">
          {agentSteps.map((step, i) => (
            <article key={step.title} className={i === active ? "is-active" : ""}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <img src={step.image} alt={step.alt} width={step.size[0]} height={step.size[1]} loading="lazy" className="story-inline" />
            </article>
          ))}
        </div>
        <div className="story-screen" aria-hidden="true">
          <AnimatePresence initial={false}>
            <motion.img
              key={shot.image}
              src={shot.image}
              alt=""
              className={shot.wide ? "is-wide" : "is-tall"}
              initial={{ y: "70%", rotate: 8, opacity: 0 }}
              animate={{ y: "0%", rotate: shot.wide ? -2 : 2, opacity: 1 }}
              exit={{ y: "-60%", rotate: -8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </AnimatePresence>
        </div>
      </div>
      <p className="note">Company names are blurred.</p>

      <div className="thirds">
        {hostbooksWork.map((w) => (
          <div key={w.title}>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HostBooks;
