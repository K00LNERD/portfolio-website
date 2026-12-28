import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { stops, type Stop } from "@/content";
import { useMedia } from "@/hooks/use-media";

const INTRO = 560;
const STEP = 440;
const TAIL = 260;
const HIGH = 96;
const LOW = 176;
const lineName = { study: "Study", web3: "Web3", product: "Product" };

const StopCard = ({ stop }: { stop: Stop }) => (
  <>
    <p className="stop-when">{stop.when}</p>
    <h3>{stop.place}</h3>
    <p className="stop-role">{stop.role}</p>
    <p>{stop.text}</p>
    {stop.image && <img src={stop.image} alt={stop.alt} loading="lazy" />}
    {stop.figure && <p className="stop-figure"><strong>{stop.figure[0]}</strong>{stop.figure[1]}</p>}
  </>
);

const Key = () => (
  <ul className="route-key">
    {(Object.keys(lineName) as (keyof typeof lineName)[]).map((line) => (
      <li key={line} className={`on-${line}`}><i aria-hidden="true" />{lineName[line]}</li>
    ))}
  </ul>
);

const y = (i: number) => (i % 2 ? LOW : HIGH);
const x = (i: number) => INTRO + i * STEP;

/** One stretch of track, with a 45 degree bend halfway like a metro map. */
const segment = (i: number) => {
  if (i === 0) return `M0 ${y(0)}H${x(0)}`;
  const mid = x(i) - STEP / 2;
  const half = Math.abs(y(i) - y(i - 1)) / 2;
  return `M${x(i - 1)} ${y(i - 1)}H${mid - half}L${mid + half} ${y(i)}H${x(i)}`;
};

const Sideways = () => {
  const ref = useRef<HTMLElement>(null);
  const [view, setView] = useState(window.innerWidth);
  useEffect(() => {
    const update = () => setView(document.documentElement.clientWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const width = INTRO + stops.length * STEP + TAIL;
  const travel = Math.max(0, width - view);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const shift = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const last = x(stops.length - 1);
  const drawn = useTransform(scrollYProgress, [0, 0.96], [view * 0.45, last + 2]);

  return (
    <section ref={ref} id="route" className="route" style={{ height: `calc(100vh + ${travel}px)` }}>
      <div className="route-stage">
        <motion.div className="route-track" style={{ x: shift, width }}>
          <svg width={width} height={LOW + 40} aria-hidden="true">
            <defs>
              <clipPath id="ridden"><motion.rect x="0" y="0" height={LOW + 40} style={{ width: drawn }} /></clipPath>
            </defs>
            {stops.map((_, i) => <path key={i} d={segment(i)} className="rail" />)}
            <g clipPath="url(#ridden)">
              {stops.map((s, i) => <path key={i} d={segment(i)} className={`rail ridden on-${s.line}`} />)}
            </g>
            {stops.map((s, i) => (
              <circle key={i} cx={x(i)} cy={y(i)} r={i === stops.length - 1 ? 19 : 13} className={`dot on-${s.line}`} />
            ))}
          </svg>
          <div className="route-intro">
            <h2>Nine stops, three lines</h2>
            <p>Hardware to Web3 to product. Keep scrolling and the line keeps moving.</p>
            <Key />
          </div>
          <ol>
            {stops.map((s, i) => (
              <li key={s.place} style={{ left: x(i) - 13, top: y(i) + 36 }}><StopCard stop={s} /></li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

const Downwards = () => (
  <section id="route" className="band route-down">
    <h2>Nine stops, three lines</h2>
    <p className="lead">Hardware to Web3 to product.</p>
    <Key />
    <ol>
      {stops.map((s) => (
        <li key={s.place} className={`on-${s.line}`}><StopCard stop={s} /></li>
      ))}
    </ol>
  </section>
);

const Route = () => {
  const roomy = useMedia("(min-width: 900px) and (min-height: 680px)");
  const still = useReducedMotion();
  return roomy && !still ? <Sideways /> : <Downwards />;
};

export default Route;
