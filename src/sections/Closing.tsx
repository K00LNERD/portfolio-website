import { useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import portrait from "@/assets/site/portrait.webp";
import { certificates, links, toolkit } from "@/content";

export const Toolkit = () => (
  <section id="toolkit" className="band toolkit">
    <h2>What's in the bag</h2>
    <div className="bag">
      {toolkit.map((group) => (
        <div key={group.title}>
          <h3>{group.title}</h3>
          <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
    </div>
    <p className="certs"><strong>Certificates</strong> {certificates.join("; ")}.</p>
  </section>
);

export const Contact = () => {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wdth = useTransform(scrollYProgress, [0.2, 1], [50, 150]);
  const fontVariationSettings = useMotionTemplate`"wdth" ${wdth}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${links.email}`;
    }
  };

  return (
    <section ref={ref} id="contact" className="band sun contact">
      <motion.h2 style={still ? undefined : { fontVariationSettings }}>Say hello</motion.h2>
      <div className="contact-grid">
        <img src={portrait} alt="Portrait of Srijan Varma" loading="lazy" />
        <div>
          <p className="lead">I'm open to product management roles, Web3 consulting and good collaborations.</p>
          <div className="actions">
            <a className="btn" href={`mailto:${links.email}`}>{links.email}</a>
            <button type="button" className="btn quiet" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
          </div>
          <ul className="contact-links">
            <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={links.cv} download="Srijan_Varma_CV.pdf">Download CV</a></li>
            <li><a href={links.phoneHref}>{links.phone}</a></li>
          </ul>
        </div>
      </div>
      <footer>
        <span>© {new Date().getFullYear()} Srijan Varma, India</span>
        <a href="#top">Back to the café wall</a>
      </footer>
    </section>
  );
};
