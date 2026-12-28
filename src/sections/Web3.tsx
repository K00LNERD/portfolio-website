import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { web3Shots } from "@/content";
import anarchyVideo from "@/assets/anarchy-3.webm";

const NFTS = 2500;
const WALLETS = 1000;

/** Every dot is 100 real things. They start scattered and settle into two blocks. */
const Dots = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: canvas, offset: ["start 0.95", "center 0.5"] });

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    let width = 0;
    let rows = 25;
    let cell = 0;
    const noise = Array.from({ length: NFTS + WALLETS }, (_, i) => {
      const a = Math.sin(i * 127.1) * 43758.5453;
      const b = Math.sin(i * 311.7) * 24634.6345;
      return [a - Math.floor(a), b - Math.floor(b)];
    });
    const draw = (progress: number) => {
      const t = still ? 1 : progress;
      const height = rows * cell;
      const nftCols = NFTS / rows;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < NFTS + WALLETS; i++) {
        const wallet = i >= NFTS;
        const n = wallet ? i - NFTS : i;
        const col = Math.floor(n / rows) + (wallet ? nftCols + 4 : 0);
        const [rx, ry] = noise[i];
        const own = Math.min(1, Math.max(0, t * 1.6 - rx * 0.6));
        const e = 1 - (1 - own) ** 3;
        const gx = (col + 0.5) * cell;
        const gy = ((n % rows) + 0.5) * cell;
        ctx.fillStyle = wallet ? "#fff" : "#141414";
        ctx.beginPath();
        ctx.arc(rx * width + (gx - rx * width) * e, ry * height + (gy - ry * height) * e, cell * 0.34, 0, 7);
        ctx.fill();
      }
    };
    const resize = () => {
      width = el.parentElement!.clientWidth;
      rows = width < 700 ? 50 : 25;
      cell = width / ((NFTS + WALLETS) / rows + 4);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = width * dpr;
      el.height = rows * cell * dpr;
      el.style.height = `${rows * cell}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(scrollYProgress.get());
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el.parentElement!);
    const stop = scrollYProgress.on("change", draw);
    return () => { observer.disconnect(); stop(); };
  }, [scrollYProgress, still]);

  return <canvas ref={canvas} role="img" aria-label="2,500 dots for 250,000 NFTs beside 1,000 dots for 100,000 wallets" />;
};

const Web3 = () => {
  const strip = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: strip, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["2%", "-34%"]);

  return (
    <section id="web3" className="band coral">
      <div className="split-head">
        <h2>Before product, I built the plumbing for games</h2>
        <p className="lead">
          At KnowFly Labs I put wallets and token templates inside more than 50 games. Each dot below is 100 of what
          the platform carried.
        </p>
      </div>
      <div className="dots">
        <Dots />
        <div className="dots-labels">
          <p><strong>250K+</strong> NFTs</p>
          <p className="wallets"><strong>100K+</strong> wallets</p>
        </div>
      </div>

      <div className="thirds">
        <div>
          <h3>Sparkshift, 2024</h3>
          <p>Vesting, airdrop, NFT, token and marketplace contracts for a play-to-earn battle royale, plus the backend behind them. Three months, a team of six.</p>
        </div>
        <div>
          <h3>Ethix Labs, 2022</h3>
          <p>NFT marketplaces and DeFi on Algorand for clients abroad, as a freelance lead.</p>
        </div>
        <div>
          <h3>Antier Solutions, 2022</h3>
          <p>Contracts for the Ultrade marketplace, a $180K client project, plus the Red Mars launchpad and lememe staking.</p>
        </div>
      </div>

      <div className="strip" ref={strip}>
        <motion.div style={{ x }}>
          <video src={anarchyVideo} autoPlay={!still} loop muted playsInline aria-label="Someone playing the Sparkshift game on a phone" />
          {web3Shots.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />)}
        </motion.div>
      </div>
    </section>
  );
};

export default Web3;
