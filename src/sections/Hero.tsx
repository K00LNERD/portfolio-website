import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import wall from "@/assets/site/wall.webp";
import { links } from "@/content";

/** Sets one line of type to exactly the width of its container. */
const FitLine = ({ children }: { children: string }) => {
  const box = useRef<HTMLHeadingElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number>();

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !text.current) return;
      const now = parseFloat(getComputedStyle(text.current).fontSize);
      setSize((now * box.current.clientWidth) / text.current.offsetWidth);
    };
    fit();
    document.fonts.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box.current!);
    observer.observe(text.current!); // the web font arriving changes the text width
    return () => observer.disconnect();
  }, []);

  return (
    <h1 ref={box} className="hero-name">
      <span ref={text} style={{ fontSize: size }}>{children}</span>
    </h1>
  );
};

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // The arch opens until the café wall fills the screen.
  const open = useTransform(p, [0, 0.6], [0, 1]);
  const top = useTransform(open, (v) => `calc(var(--arch-top) * ${1 - v})`);
  const side = useTransform(open, (v) => `calc(var(--arch-side) * ${1 - v})`);
  const round = useTransform(open, (v) => `calc(var(--arch-round) * ${1 - v})`);
  const drop = useTransform(open, (v) => `calc(var(--photo-drop) * ${1 - v})`);
  const clipPath = useMotionTemplate`inset(${top} ${side} 0px ${side} round ${round} ${round} 0px 0px)`;
  const lift = useTransform(p, [0, 0.35], ["0%", "-60%"]);
  const fade = useTransform(p, [0, 0.1], [1, 0]);
  const cardY = useTransform(p, [0.55, 0.8], ["calc(100% + 12vh)", "calc(0% + 0vh)"]);

  return (
    <section ref={ref} id="top" className={`hero ${still ? "is-still" : ""}`}>
      <div className="hero-stage">
        <motion.div className="hero-copy" style={still ? undefined : { y: lift }}>
          <FitLine>Srijan Varma</FitLine>
          <motion.div className="hero-side hero-left" style={still ? undefined : { opacity: fade }}>
            <p className="lead">Product manager who used to write the smart contracts.</p>
          </motion.div>
          <motion.div className="hero-side hero-right" style={still ? undefined : { opacity: fade }}>
            <p>Now at HostBooks, building ERP integrations and AI agents.</p>
            <p className="open"><i aria-hidden="true" />Open to product roles</p>
          </motion.div>
        </motion.div>
        <motion.div className="hero-photo" style={still ? undefined : { clipPath }}>
          <motion.img
            src={wall}
            alt="Srijan leaning against a sunlit yellow café wall painted with a cactus and an elephant under a balloon"
            style={still ? undefined : { y: drop }}
          />
        </motion.div>
        <motion.div className="hero-card" style={still ? undefined : { y: cardY }}>
          <h2>I took the long way to product.</h2>
          <p>Through a hardware lab, five blockchain jobs, two years on the road and an MBA.</p>
          <div className="actions">
            <a className="btn" href="#route">Follow the route</a>
            <a className="btn quiet" href={links.cv} download="Srijan_Varma_CV.pdf">Download CV</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
