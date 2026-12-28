import { motion, useScroll, useSpring } from "framer-motion";
import { links } from "@/content";

const items = [
  ["Route", "#route"],
  ["Work", "#hostbooks"],
  ["Projects", "#projects"],
  ["Travels", "#travels"],
];

const Nav = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return (
    <header className="nav">
      <a href="#top" className="nav-name">Srijan</a>
      <nav aria-label="Main">
        {items.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <a className="nav-cta" href="#contact">Say hello</a>
      <motion.span className="nav-progress" style={{ scaleX }} aria-hidden="true" />
      <a className="sr-only" href={links.cv} download="Srijan_Varma_CV.pdf">Download CV</a>
    </header>
  );
};

export default Nav;
