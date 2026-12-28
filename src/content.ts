import vit from "@/assets/site/vit.webp";
import iift from "@/assets/site/iift.webp";
import cars24 from "@/assets/site/cars24.webp";
import hostbooks1 from "@/assets/site/hostbooks-1.webp";
import hostbooks2 from "@/assets/site/hostbooks-2.webp";
import hostbooks3 from "@/assets/site/hostbooks-3.webp";
import supaki1 from "@/assets/site/supaki-1.webp";
import anarchy1 from "@/assets/site/anarchy-1.webp";
import ethix1 from "@/assets/site/ethix-1.webp";
import ethix2 from "@/assets/site/ethix-2.webp";
import chai from "@/assets/site/chai.webp";
import yolo from "@/assets/site/yolo.webp";
import home from "@/assets/site/home.webp";
import glove from "@/assets/site/glove.webp";
import robot from "@/assets/site/robot.webp";
import baliGate from "@/assets/site/bali-gate.webp";
import volcano from "@/assets/site/volcano.webp";
import cove from "@/assets/site/cove.webp";
import cove2 from "@/assets/site/cove-2.webp";
import surf from "@/assets/site/surf.webp";
import falls from "@/assets/site/falls.webp";
import jetski from "@/assets/site/jetski.webp";
import adiyogi from "@/assets/site/adiyogi.webp";
import burj from "@/assets/site/burj.webp";
import nightCar from "@/assets/site/night-car.webp";
import raft from "@/assets/site/raft.webp";
import snow from "@/assets/site/snow.webp";
import map from "@/assets/site/map.webp";

export const links = {
  email: "nsrijan90@gmail.com",
  phone: "+91 626 474 3015",
  phoneHref: "tel:+916264743015",
  linkedin: "https://www.linkedin.com/in/srijan-varma-iift/",
  github: "https://github.com/K00LNERD",
  cv: "/Srijan Varma_CV.pdf",
};

export type Line = "study" | "web3" | "product";

export interface Stop {
  when: string;
  place: string;
  role: string;
  text: string;
  line: Line;
  image?: string;
  alt?: string;
  /** Shown as a tile when there is no photo of the stop. */
  figure?: [value: string, label: string];
}

/** Oldest first: the route is read left to right. */
export const stops: Stop[] = [
  {
    when: "2019 – 2023",
    place: "VIT Vellore",
    role: "B.Tech, Electronics & Communication",
    text: "Sensor gloves, robots and hackathons. Coordinated VITTUC, a mock United Nations on AI regulation and green energy.",
    line: "study",
    image: vit,
    alt: "Srijan with teammates holding a Hack 4 Cause banner",
  },
  {
    when: "Jan – May 2022",
    place: "Antier Solutions",
    role: "Blockchain developer intern",
    text: "Smart contracts in Solidity, Algorand and Tezos, including the Ultrade marketplace.",
    line: "web3",
    figure: ["$180K", "client project"],
  },
  {
    when: "Jun – Sep 2022",
    place: "Ethix Labs",
    role: "Freelance blockchain lead",
    text: "Algorand work for international clients: NFTs, marketplaces and DeFi.",
    line: "web3",
    image: ethix1,
    alt: "Gladiator Mayhem game website",
  },
  {
    when: "Oct 2022 – Apr 2023",
    place: "KnowFly Labs",
    role: "Blockchain developer",
    text: "Wallets and token templates that game studios could plug straight into their games.",
    line: "web3",
    image: supaki1,
    alt: "Game screen showing a player acquiring an item",
  },
  {
    when: "May 2023 – Mar 2024",
    place: "Polyverse",
    role: "Freelance blockchain developer",
    text: "Built for a client on an NFT marketplace while studying for the CAT.",
    line: "web3",
    figure: ["98.24", "CAT percentile"],
  },
  {
    when: "Apr – Jul 2024",
    place: "Sparkshift",
    role: "Blockchain lead",
    text: "Led a six-member game team and built the blockchain backend, contracts and marketplace in three months.",
    line: "web3",
    image: anarchy1,
    alt: "Anarchy battle royale game website",
  },
  {
    when: "2024 – 2026",
    place: "IIFT Kolkata",
    role: "MBA, International Business",
    text: "Two years on strategy, markets and trade, with product management as the focus.",
    line: "study",
    image: iift,
    alt: "The red IIFT Kolkata campus building beside the water",
  },
  {
    when: "Apr – Jun 2025",
    place: "CARS24",
    role: "Product management intern",
    text: "Moved credit policy into a rules engine. Policy changes got 66% faster.",
    line: "product",
    image: cars24,
    alt: "Srijan standing behind the I love CARS24 sign",
  },
  {
    when: "May 2026 – now",
    place: "HostBooks",
    role: "Product manager",
    text: "Enterprise ERP integrations, AI-enabled finance products and an agent that finds leads.",
    line: "product",
    image: hostbooks1,
    alt: "HostBooks AI sales agent dashboard with company names blurred",
  },
];

export const agentSteps = [
  {
    title: "It starts with public signals",
    text: "The agent reads what companies already say in public: what they do, who they are hiring and which technology they run. Out comes a list of likely ERP prospects, ranked by priority.",
    image: hostbooks1,
    size: [2000, 1125],
    alt: "Lead dashboard with metrics, filters and a ranked list of prospects",
    wide: true,
  },
  {
    title: "Every lead gets a profile",
    text: "Scale, workforce and the software a company uses today, with the source of each clue kept beside it so a salesperson can check it.",
    image: hostbooks2,
    size: [1076, 1606],
    alt: "Lead profile showing company scale, workforce and current software",
    wide: false,
  },
  {
    title: "Then the first draft of the pitch",
    text: "Likely pain points are matched to what the ERP can do, and an outreach email is drafted for a person to edit and send.",
    image: hostbooks3,
    size: [1060, 1618],
    alt: "Lead profile showing pain points, matching ERP features and a draft email",
    wide: false,
  },
];

export const hostbooksWork = [
  {
    title: "ERP integrations",
    text: "I own requirements and solution discovery for integrations with outside partners, and sit between Business, Product, Technology and Implementation.",
  },
  {
    title: "Product discovery",
    text: "I lead discovery across manufacturing, hospitality and professional services: find the gaps, then decide which ones matter for adoption.",
  },
  {
    title: "AI-enabled finance",
    text: "With Grant Thornton, I map what the ERP already does against what the partner needs, and split the work into MVP and phase two.",
  },
];

export interface Project {
  name: string;
  year: string;
  kind: string;
  text: string;
  image?: string;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "Prepomania",
    year: "2025",
    kind: "AI",
    text: "Practice interviews with an AI avatar, then get a report on your answers, body language and tone.",
    links: [
      { label: "Visit", href: "https://www.prepomania.com/" },
      { label: "Watch demo", href: "https://www.loom.com/share/3331fe8362194f15b0f65b507a77614e" },
    ],
  },
  {
    name: "chAI News",
    year: "2023",
    kind: "AI",
    text: "A news site that picks stories by virality and rewrites them in a Gen Z voice.",
    image: chai,
    links: [{ label: "Visit", href: "https://chai-frontend-green.vercel.app/" }],
  },
  {
    name: "AR eBook reader",
    year: "2022",
    kind: "Computer vision",
    text: "Pick up any paper book and read a different one on its pages, through AR glasses.",
    links: [{ label: "Watch demo", href: "https://www.youtube.com/watch?v=YTtFW45mvKg" }],
  },
  {
    name: "Health monitor",
    year: "2022",
    kind: "Published research",
    text: "Muscle signals from EMG sensors, cleaned up and tracked in real time.",
    links: [
      {
        label: "Read paper",
        href: "https://www.researchgate.net/publication/357719542_IoT_Enabled_EMG_Monitoring_Health_System_with_SASS_based_Signal_Denoising",
      },
      { label: "Watch demo", href: "https://drive.google.com/file/d/1ysHOoBoZwv8HXxVPVevfPaN3nra4ewq6/view?usp=sharing" },
    ],
  },
  {
    name: "YOLO detection",
    year: "2021",
    kind: "Computer vision",
    text: "Real-time object detection, tested on the most serious image available: the cat meme.",
    image: yolo,
    links: [{ label: "See code", href: "https://github.com/K00LNERD/yolo" }],
  },
  {
    name: "Home automation",
    year: "2021",
    kind: "Hardware",
    text: "Sensors and a Raspberry Pi to run appliances remotely and watch energy use.",
    image: home,
    links: [{ label: "See code", href: "https://github.com/K00LNERD/Home-Automation" }],
  },
  {
    name: "GauntSlate",
    year: "2020",
    kind: "Hardware",
    text: "A glove that turns sign language into text using flex sensors and machine learning.",
    image: glove,
    links: [{ label: "See code", href: "https://github.com/K00LNERD/Gauntslate/tree/master" }],
  },
  {
    name: "Gesture robot",
    year: "2020",
    kind: "Hardware",
    text: "Tilt your hand and the robot follows, over radio.",
    image: robot,
    links: [{ label: "GitHub profile", href: "https://github.com/K00LNERD" }],
  },
];

/** x and y are the resting place on the table, in percent. */
export const photos = [
  { src: falls, caption: "Waterfall stop", x: 1, y: 5, r: -7, w: 250 },
  { src: burj, caption: "Dubai, late", x: 21, y: 0, r: 4, w: 180 },
  { src: volcano, caption: "Office chair, upgraded", x: 36, y: 6, r: -3, w: 260 },
  { src: snow, caption: "Snow day", x: 60, y: 1, r: 6, w: 180 },
  { src: adiyogi, caption: "Adiyogi, Coimbatore", x: 75, y: 7, r: -4, w: 250 },
  { src: cove, caption: "Found a beach", x: 6, y: 35, r: 5, w: 260 },
  { src: nightCar, caption: "Good parking spot", x: 28, y: 40, r: -6, w: 230 },
  { src: baliGate, caption: "Bali", x: 45, y: 32, r: 3, w: 290 },
  { src: raft, caption: "Rafting", x: 70, y: 38, r: -5, w: 260 },
  { src: jetski, caption: "Dubai, early", x: 2, y: 62, r: -4, w: 175 },
  { src: surf, caption: "Surf lessons", x: 19, y: 68, r: 7, w: 250 },
  { src: cove2, caption: "The way down", x: 50, y: 68, r: -5, w: 250 },
  { src: map, caption: "The map so far", x: 76, y: 64, r: 4, w: 230 },
];

export const web3Shots = [
  { src: ethix2, alt: "Token launch website" },
  { src: supaki1, alt: "Player acquiring an item in a game" },
  { src: anarchy1, alt: "Anarchy battle royale website" },
  { src: ethix1, alt: "Gladiator Mayhem website" },
];

export const toolkit = [
  { title: "Product", items: ["Product discovery", "MVP scoping", "Requirements", "Stakeholder management", "Agile and Scrum", "A/B testing", "Data analysis"] },
  { title: "Technical", items: ["Python", "Solidity", "Web3.js", "API and ERP integrations", "AI agents", "Low-code automation", "Git", "Testing and QA"] },
  { title: "Web3", items: ["Smart contracts", "Algorand", "NFT and token standards", "DeFi protocols", "Wallet integration", "Tokenomics"] },
  { title: "Business", items: ["International business", "Cross-functional leadership", "Client management", "Market analysis"] },
];

export const certificates = [
  "Product Management Marketing, Udemy, 2024",
  "Product Management 101, Udemy, 2024",
  "Computational Vision, University of Colorado Boulder, 2020",
];
