import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { photos } from "@/content";
import { useMedia } from "@/hooks/use-media";

const Travels = () => {
  const table = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<number[]>(photos.map((_, i) => i));
  const [round, setRound] = useState(0);
  const loose = useMedia("(min-width: 900px) and (pointer: fine)");
  const raise = (i: number) => setOrder((o) => [...o.filter((n) => n !== i), i]);

  return (
    <section id="travels" className="band sky">
      <div className="split-head">
        <h2>Two years with a laptop and a backpack</h2>
        <p className="lead">
          I worked remotely while travelling through India, Dubai and Bali.{" "}
          {loose && <>Go on, move the photos around. <button type="button" className="textlink" onClick={() => setRound((r) => r + 1)}>Tidy up</button></>}
        </p>
      </div>
      <div ref={table} className={loose ? "table" : "swipe"} key={`${loose}-${round}`} tabIndex={loose ? undefined : 0} aria-label="Travel photos" role="group">
        {photos.map((p, i) =>
          loose ? (
            <motion.figure
              key={p.src}
              drag
              dragConstraints={table}
              dragElastic={0.15}
              onPointerDown={() => raise(i)}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.w, zIndex: order.indexOf(i) + 1 }}
              initial={{ rotate: p.r * 3, y: 60 }}
              whileInView={{ rotate: p.r, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.04 }}
              whileDrag={{ scale: 1.1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
            >
              <img src={p.src} alt={p.caption} draggable={false} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </motion.figure>
          ) : (
            <figure key={p.src}>
              <img src={p.src} alt={p.caption} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ),
        )}
      </div>
    </section>
  );
};

export default Travels;
