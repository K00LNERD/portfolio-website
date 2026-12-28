import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import desk from "@/assets/site/cars24-desk.webp";

/** Made-up applicants from a fixed seed, so everyone sees the same crowd. */
const applicants = (() => {
  let seed = 24;
  const next = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 220 }, () => {
    const score = 565 + Math.round(280 * (0.8 * next() + 0.2 * next()));
    const load = 5 + Math.round(64 * next() * (1 - (score - 565) / 700));
    return { score, load };
  });
})();

const W = 640;
const H = 400;
const px = (score: number) => ((score - 550) / 310) * W;
const py = (load: number) => H - (load / 75) * H;

const presets = [
  { name: "Cautious", score: 760, load: 30 },
  { name: "Balanced", score: 690, load: 45 },
  { name: "Open", score: 620, load: 60 },
];

const Cars24 = () => {
  const [score, setScore] = useState(690);
  const [load, setLoad] = useState(45);
  const passes = useMemo(() => applicants.map((a) => a.score >= score && a.load <= load), [score, load]);
  const approved = passes.filter(Boolean).length;

  return (
    <section id="cars24" className="band">
      <div className="split-head">
        <h2>CARS24: turning loan policy into something you can edit</h2>
        <p className="lead">
          Credit rules lived in an internal system, so every policy change was slow. In a three-month internship I
          helped move them into a low-code rules engine that policy teams can change themselves.
        </p>
      </div>

      <div className="engine">
        <div className="engine-panel">
          <h3>Try being the policy team</h3>
          <div className="presets" role="group" aria-label="Policy presets">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={p.score === score && p.load === load}
                onClick={() => { setScore(p.score); setLoad(p.load); }}
              >
                {p.name}
              </button>
            ))}
          </div>
          <label htmlFor="rule-score">
            Credit score at least <output>{score}</output>
            <input id="rule-score" type="range" min={560} max={850} step={5} value={score} onChange={(e) => setScore(+e.target.value)} />
          </label>
          <label htmlFor="rule-load">
            Existing loan payments under <output>{load}% of income</output>
            <input id="rule-load" type="range" min={5} max={70} step={1} value={load} onChange={(e) => setLoad(+e.target.value)} />
          </label>
          <p className="engine-result" aria-live="polite">
            <strong>{approved}</strong> of {applicants.length} approved
          </p>
          <p className="note">A toy with made-up applicants. Not CARS24's real rules or data.</p>
        </div>
        <figure className="engine-chart">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${approved} of ${applicants.length} sample applicants pass both rules`}>
            <rect className="pass-zone" x={px(score)} y={py(load)} width={W - px(score)} height={H - py(load)} />
            {applicants.map((a, i) => (
              <circle key={i} cx={px(a.score)} cy={py(a.load)} r={passes[i] ? 6.5 : 4.5} className={passes[i] ? "yes" : "no"} />
            ))}
          </svg>
          <figcaption><span>Left to right: credit score, 550 to 860</span><span>Bottom to top: income already going to loans, 0 to 75%</span></figcaption>
        </figure>
      </div>

      <div className="proof">
        <div className="proof-bars">
          <h3>Time to change a policy, down 66%</h3>
          <div><span>Before</span><motion.b initial={{ width: "30%" }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 0.9 }} /></div>
          <div><span>After</span><motion.b className="after" initial={{ width: "100%" }} whileInView={{ width: "34%" }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.5 }} /></div>
        </div>
        <dl className="figures">
          <div><dt>10,000+</dt><dd>lead records checked against the old system</dd></div>
          <div><dt>98%</dt><dd>of mismatches traced and resolved, using a Python test suite</dd></div>
          <div><dt>₹75 lakh</dt><dd>approximate profit increase it contributed to</dd></div>
        </dl>
        <img src={desk} alt="Srijan in a suit at the CARS24 office" loading="lazy" />
      </div>
    </section>
  );
};

export default Cars24;
