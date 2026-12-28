import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import glove from "@/assets/site/glove.webp";
import anarchy from "@/assets/site/anarchy-1.webp";
import volcano from "@/assets/site/volcano.webp";
import iift from "@/assets/site/iift.webp";
import hostbooks from "@/assets/site/hostbooks-1.webp";

const parts: (string | { img: string })[] = [
  "I trained as an electronics engineer and built", { img: glove }, "gloves that translate sign language.",
  "Then I wrote smart contracts for", { img: anarchy }, "games, and led the team building one.",
  "I worked remotely", { img: volcano }, "from wherever looked interesting for two years,",
  "then went back to school", { img: iift }, "for an MBA.",
  "Now I decide what gets built", { img: hostbooks }, "and I still know how to build it.",
];

const Piece = ({ p, at, children }: { p: MotionValue<number>; at: [number, number]; children: ReactNode }) => {
  const opacity = useTransform(p, at, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

const Manifesto = () => {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const done = useTransform(scrollYProgress, () => 1);
  const pieces = parts.flatMap((part): ReactNode[] =>
    typeof part === "string"
      ? part.split(" ")
      : [<img key={part.img} src={part.img} alt="" className="inline-shot" loading="lazy" />],
  );
  return (
    <section className="band manifesto">
      <p ref={ref}>
        {pieces.map((piece, i) => (
          <Piece key={i} p={still ? done : scrollYProgress} at={[i / pieces.length, (i + 4) / (pieces.length + 3)]}>
            {piece}
          </Piece>
        ))}
      </p>
    </section>
  );
};

export default Manifesto;
