import HeroSection from "@/components/HeroSection";
import TimelineNav from "@/components/TimelineNav";
import TimelineTile from "@/components/TimelineTile";
import ExperienceCard from "@/components/ExperienceCard";
import EducationCard from "@/components/EducationCard";
import SkillsSection from "@/components/SkillsSection";
import ImpactDashboard from "@/components/ImpactDashboard";
import PersonalSection from "@/components/PersonalSection";
import ContactSection from "@/components/ContactSection";
import ProjectCard from "@/components/ProjectCard";
import techBackground from "@/assets/tech-background.jpg";
import hostbooksImage1 from "@/assets/hostbooks-1.webp";
import hostbooksImage2 from "@/assets/hostbooks-2.png";
import hostbooksImage3 from "@/assets/hostbooks-3.webp";
import cars24Image1 from "@/assets/cars24-1.jpeg";
import cars24Image2 from "@/assets/cars24-2.jpeg";
import anarchyImage1 from "@/assets/anarchy-1.png";
import anarchyImage2 from "@/assets/anarchy-2.png";
import anarchyVideo from "@/assets/anarchy-3.webm";
import supakiImage1 from "@/assets/supaki-1.png";
import supakiImage2 from "@/assets/supaki-2.png";
import supakiImage3 from "@/assets/Supaki-3.png";
import ethixImage1 from "@/assets/ethixslabs-1.png";
import ethixImage2 from "@/assets/ethixslabs-2.png";
import ethixImage3 from "@/assets/ethixslabs-3.png";
import iiftImage1 from "@/assets/iift-1.jpeg";
import iiftImage2 from "@/assets/iift-2.jpeg";
import vitImage1 from "@/assets/vit-1.jpeg";
import vitImage2 from "@/assets/vit-2.jpeg";
import travelImage1 from "@/assets/t-1.jpeg";
import travelImage2 from "@/assets/t-2.jpeg";
import travelImage3 from "@/assets/t-3.jpeg";
import travelImage4 from "@/assets/t-4.jpeg";
import travelImage5 from "@/assets/t-5.jpeg";
import travelImage6 from "@/assets/t-6.jpeg";
import travelImage7 from "@/assets/t-7.jpeg";
import travelImage8 from "@/assets/t-8.jpeg";
import travelImage10 from "@/assets/t-10.jpeg";
import travelImage11 from "@/assets/t-11.jpeg";
import travelImage12 from "@/assets/t-12.jpeg";
import travelImage13 from "@/assets/t-13.jpeg";
import travelImage14 from "@/assets/t-14.jpeg";
import chaiImage1 from "@/assets/chai-1.png";
import chaiImage2 from "@/assets/chai-2.png";
import chaiImage3 from "@/assets/chai-3.png";
import yoloImage1 from "@/assets/yolo-1.jpeg";
import yoloImage2 from "@/assets/yolo-2.jpeg";
import yoloImage3 from "@/assets/yolo-3.jpeg";
import homeImage1 from "@/assets/home-1.png";
import gountslateImage from "@/assets/Gountslate.jpeg";
import robotImage from "@/assets/robot.jpeg";
import mapImage from "@/assets/map.png";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Fixed tech background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${techBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
      </div>
      
      {/* Content wrapper */}
      <div className="relative z-10">
        <TimelineNav />
        
        {/* Hero Section */}
        <section id="hero">
          <HeroSection />
        </section>

        {/* Timeline Content */}
        <div id="timeline" className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Present - HostBooks Ltd. */}
            <TimelineTile
              id="present"
              year="2026"
              title="Product Management"
              subtitle="HostBooks Ltd. • Enterprise ERP & AI Integrations"
              icon="work"
              isActive={true}
            >
              <ExperienceCard
                company="HostBooks Ltd."
                role="Product Manager"
                duration="May 2026 - Present"
                location="India"
                description="Acting as the primary bridge between Business, Product, Technology, and Implementation teams to drive enterprise ERP integrations and AI-enabled financial workflows. Leading product and API discovery with strategic partners, translating partner and customer pain points into scalable product requirements and technical execution."
                achievements={[
                  "Owned product requirements and solution discovery for external partner ERP integrations across Business, Product, Tech, and Implementation teams",
                  "Led product discovery for enterprise ERP use cases across manufacturing, HORECA, and professional-services ecosystems to identify gaps and prioritize adoption capabilities",
                  "Partnered with Grant Thornton to define MVP vs. Phase 2 requirements for an AI-enabled financial management product mapped against existing ERP capabilities",
                  "Drove API and integration discovery with technology partners, coordinating UI, API, and implementation stakeholders toward technical feasibility and execution",
                  "Built an AI-powered lead-generation agent that identifies potential ERP prospects from publicly available company, hiring, and technology signals",
                  "Developed automation and agent-based workflows using AI and low-code tooling",
                ]}
                technologies={[
                  "Enterprise ERP",
                  "API Integrations",
                  "Product Discovery",
                  "MVP Scoping",
                  "AI Agents",
                  "Low-Code Workflows",
                  "Stakeholder Management",
                ]}
                media={[
                  { type: "image", url: hostbooksImage1, alt: "HostBooks AI Sales Agent lead dashboard" },
                  { type: "image", url: hostbooksImage2, aspectRatio: "portrait", alignTop: true, alt: "Lead intelligence profile with company scale and technology footprint" },
                  { type: "image", url: hostbooksImage3, aspectRatio: "portrait", alignTop: true, alt: "Lead pain points, ERP alignment and tailored outreach email" },
                ]}
                customMediaLayout={true}
                isCurrent={true}
                variant="highlight"
              />
            </TimelineTile>

            {/* CARS24 - Product Management Intern */}
            <TimelineTile
              id="cars24"
              year="2025"
              title="Product Management Intern"
              subtitle="CARS24 • Leading BRE Migration"
              icon="work"
            >
              <ExperienceCard
                company="CARS24"
                role="Product Management Intern"
                duration="Apr 2025 - Jun 2025"
                location="India"
                description="Leading the transformation of credit decisioning infrastructure through a strategic BRE migration initiative. Driving end-to-end product ownership of the Business Rules Engine migration, collaborating with cross-functional teams to streamline loan approval workflows and enhance operational efficiency."
                achievements={[
                  "Spearheaded BRE migration reducing turnaround time by 66%",
                  "Validated 10,000+ records ensuring seamless data integrity",
                  "Projected ₹75 Lakh annual profit increase through process optimization",
                  "Collaborated with engineering and data teams for end-to-end delivery",
                ]}
                metrics={[
                  { value: 66, suffix: "%", label: "TAT Reduction" },
                  { value: 75, prefix: "₹", suffix: "L", label: "Profit Increase" },
                  { value: 10000, suffix: "+", label: "Records Validated" },
                ]}
                technologies={["Python", "BRE Systems", "Data Validation", "Process Optimization"]}
                media={[
                  { type: "image", url: cars24Image1, aspectRatio: "landscape" },
                  { type: "image", url: cars24Image2, aspectRatio: "portrait" },
                ]}
                customMediaLayout={true}
              />
            </TimelineTile>

            {/* Blockchain Leadership */}
            <TimelineTile
              id="blockchain-lead"
              year="2024"
              title="Blockchain Leadership"
              subtitle="Sparkshift • Web3 Architecture"
              icon="work"
            >
              <div className="space-y-6">
                <ExperienceCard
                  company="Sparkshift"
                  role="Blockchain Lead"
                  duration="Apr 2024 - Jul 2024"
                  description="Architected Web3 gaming infrastructure for a play-to-earn ecosystem. Led the development of comprehensive smart contract suite including Vesting, Airdrop, NFT, FT, and Marketplace contracts. Integrated Wallet-as-a-Service (WaaS) for seamless user onboarding."
                  achievements={[
                    "Designed and deployed complete smart contract ecosystem in 3 months",
                    "Led a 6-member game development team through end-to-end token and marketplace integration",
                    "Integrated Wallet-as-a-Service for frictionless Web3 onboarding",
                    "Collaborated with 3D designers for immersive gaming experience",
                    "Established technical architecture for scalable gaming platform",
                  ]}
                  technologies={["Solidity", "Web3.js", "NFT Standards", "WaaS", "Play-to-Earn"]}
                  media={[
                    { type: "image", url: anarchyImage1, aspectRatio: "landscape" },
                    { type: "image", url: anarchyImage2, aspectRatio: "landscape" },
                    { type: "video", url: anarchyVideo, aspectRatio: "landscape" },
                  ]}
                  customMediaLayout={true}
                />
              </div>
            </TimelineTile>

            {/* Developer Foundations */}
            <TimelineTile
              id="blockchain-dev"
              year="2022-24"
              title="Developer Foundations"
              subtitle="Polyverse, KnowFly Labs, Ethix Labs & Antier Solutions"
              icon="work"
            >
              <div className="space-y-6">
                <ExperienceCard
                  company="Polyverse"
                  role="Freelance Blockchain Developer"
                  duration="May 2023 - Mar 2024"
                  description="Freelance developer for a client on Polyverse, an NFT marketplace, while preparing for the CAT."
                  achievements={[
                    "Worked on the Polyverse NFT marketplace for a freelance client",
                    "Scored 98.24 percentile in the CAT alongside freelance work",
                  ]}
                  technologies={["NFT Marketplace", "Blockchain Development"]}
                />

                <ExperienceCard
                  company="KnowFly Labs"
                  role="Blockchain Developer"
                  duration="Oct 2022 - Apr 2023"
                  description="Built the foundational blockchain infrastructure that powered the platform's growth from 0 to 50+ games. Created reusable NFT/FT templates and integrated wallet solutions managing 100K wallets and 250K NFTs."
                  achievements={[
                    "Scaled platform from 0 to 50+ games onboarded",
                    "Built wallet integration managing 100K+ user wallets",
                    "Created 250K+ NFTs through optimized minting templates",
                    "Developed comprehensive developer documentation",
                  ]}
                  metrics={[
                    { value: 50, suffix: "+", label: "Games Onboarded" },
                    { value: 100, suffix: "K", label: "Wallets Managed" },
                    { value: 250, suffix: "K", label: "NFTs Created" },
                  ]}
                  technologies={["Algorand", "NFT Templates", "Wallet Integration", "APIs"]}
                  media={[
                    { type: "image", url: supakiImage1, aspectRatio: "landscape" },
                    { type: "image", url: supakiImage2, aspectRatio: "landscape" },
                    { type: "image", url: supakiImage3, aspectRatio: "landscape" },
                  ]}
                  customMediaLayout={true}
                />

                <ExperienceCard
                  company="Ethix Labs"
                  role="Freelance Blockchain Lead"
                  duration="Jun 2022 - Sep 2022"
                  location="Remote"
                  description="Developed Algorand solutions for international clients on a freelance basis, spanning NFTs, marketplaces, and DeFi."
                  achievements={[
                    "Built NFT marketplaces and DeFi protocols on Algorand",
                    "Established technical documentation and development standards",
                  ]}
                  technologies={["Algorand", "Smart Contracts", "NFT Marketplace", "DeFi", "PyTeal"]}
                  media={[
                    { type: "image", url: ethixImage1, aspectRatio: "landscape" },
                    { type: "image", url: ethixImage2, aspectRatio: "landscape" },
                    { type: "image", url: ethixImage3, aspectRatio: "landscape" },
                  ]}
                  customMediaLayout={true}
                />

                <ExperienceCard
                  company="Antier Solutions Pvt. Ltd."
                  role="Blockchain Developer Intern"
                  duration="Jan 2022 - May 2022"
                  description="Built DeFi and NFT products and their smart contracts across Solidity, Algorand, and Tezos, working in GitHub-based Agile sprints."
                  achievements={[
                    "Built smart contracts for Ultrade, a decentralized marketplace for a $180K client project",
                    "Worked on the Red Mars launchpad and lememe staking products",
                  ]}
                  technologies={["Solidity", "Algorand", "Tezos", "Smart Contracts", "DeFi", "NFTs"]}
                />
              </div>
            </TimelineTile>

            {/* Education Journey */}
            <TimelineTile
              id="education"
              year="2019-26"
              title="Education Journey"
              subtitle="IIFT Kolkata • VIT Vellore"
              icon="education"
            >
              <div className="space-y-6">
                <EducationCard
                  institution="Indian Institute of Foreign Trade (IIFT)"
                  degree="Master of Business Administration"
                  specialization="International Business"
                  duration="2024 - 2026"
                  achievements={[
                    "Pursuing specialization in International Business Strategy",
                    "Bridging technical expertise with business acumen",
                    "Focus on product management and market strategy",
                  ]}
                  certifications={[
                    { name: "Product Management Marketing", provider: "Udemy", year: "2024" },
                    { name: "Product Management 101", provider: "Udemy", year: "2024" },
                  ]}
                  media={[
                    { type: "image", url: iiftImage1 },
                    { type: "image", url: iiftImage2 },
                  ]}
                />

                <EducationCard
                  institution="VIT Vellore"
                  degree="Bachelor of Technology"
                  specialization="Electronics & Communication Engineering"
                  duration="2019 - 2023"
                  score="CGPA: 7.07/10"
                  achievements={[
                    "Event Coordinator - IET on Campus VIT (2019)",
                    "VITTUC Conference - Led mock UN setup on AI regulation & green energy",
                    "Collaborated with industry leaders including representatives from Tesla and Google",
                  ]}
                  certifications={[
                    { name: "Computational Vision", provider: "University of Colorado Boulder", year: "2020" },
                  ]}
                  media={[
                    { type: "image", url: vitImage1 },
                    { type: "image", url: vitImage2 },
                  ]}
                />
                
              </div>
            </TimelineTile>

            {/* Projects Section */}
            <TimelineTile
              id="projects"
              year="Projects"
              title="Side Projects"
              subtitle="Building ideas into reality"
              icon="work"
            >
              <div className="relative -mx-4 px-4">
                {/* Scroll hint - right arrow */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                  <div className="flex items-center gap-2 text-muted-foreground/50 animate-pulse">
                    <span className="text-sm hidden md:block">Scroll</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="Prepomania"
                      description="AI-powered Avatar based interview preparation platform helping candidates practice and improve their interview skills with personalized feedback and detailed report of answer quality, body language and tonality."
                      technologies={["React", "AI/ML", "Node.js"]}
                      category="EdTech"
                      year="2024"
                      liveUrl="https://www.prepomania.com/"
                      videoUrl="https://www.loom.com/share/3331fe8362194f15b0f65b507a77614e"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="chAI News"
                      description="AI-powered news portal that auto-generates articles using LLMs from public news APIs. Curates science, tech, and business news based on virality and writes in Gen-Z tone, delivering fresh content frequently."
                      technologies={["React", "LLM", "News API", "AI"]}
                      category="AI"
                      year="2023"
                      liveUrl="https://chai-frontend-green.vercel.app/"
                      image={chaiImage1}
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="AR eBook Reader"
                      description="Machine vision based object tracking project for AR glasses. Avid book readers can pick any physical book and overlay a digital copy of another book, experiencing the immersive feel of reading a physical book at the cost of an epub."
                      technologies={["Computer Vision", "AR", "Object Tracking", "Machine Learning"]}
                      category="AR/VR"
                      year="2022"
                      videoUrl="https://www.youtube.com/watch?v=YTtFW45mvKg"
                      githubUrl="https://www.youtube.com/watch?v=YTtFW45mvKg"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="IoT Health Monitor"
                      description="IoT-enabled EMG monitoring health system with SASS-based signal denoising for real-time tracking of vital signs and muscle activity. Published research demonstrating cloud-based analytics and healthcare IoT integration."
                      technologies={["IoT", "EMG Sensors", "Arduino", "SASS", "Signal Processing"]}
                      category="Healthcare"
                      year="2022"
                      videoUrl="https://drive.google.com/file/d/1ysHOoBoZwv8HXxVPVevfPaN3nra4ewq6/view?usp=sharing"
                      githubUrl="https://www.researchgate.net/publication/357719542_IoT_Enabled_EMG_Monitoring_Health_System_with_SASS_based_Signal_Denoising"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="YOLO Object Detection"
                      description="Computer vision deep learning project using YOLO algorithm for real-time object detection and classification."
                      technologies={["Python", "YOLO", "OpenCV", "TensorFlow"]}
                      category="Deep Learning"
                      year="2021"
                      image={yoloImage1}
                      githubUrl="https://github.com/K00LNERD/yolo"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="IoT Home Automation"
                      description="Smart home automation system using IoT sensors and microcontrollers for remote control of appliances and energy monitoring."
                      technologies={["IoT", "Raspberry Pi", "MQTT", "Mobile App"]}
                      category="IoT"
                      year="2021"
                      image={homeImage1}
                      githubUrl="https://github.com/K00LNERD/Home-Automation"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="GauntSlate"
                      description="Sign language to text translation glove using flex sensors and machine learning to bridge communication gaps for the deaf community."
                      technologies={["Arduino", "ML", "Flex Sensors", "Python"]}
                      category="Accessibility"
                      year="2020"
                      image={gountslateImage}
                      githubUrl="https://github.com/K00LNERD/Gauntslate/tree/master"
                    />
                  </div>
                  <div className="flex-shrink-0 w-96 snap-start">
                    <ProjectCard
                      title="Gesture Control Robot"
                      description="Hand gesture controlled robot using accelerometer and wireless communication for intuitive robot navigation and control."
                      technologies={["Arduino", "Accelerometer", "RF Module"]}
                      category="Robotics"
                      year="2020"
                      image={robotImage}
                      githubUrl="https://github.com/K00LNERD"
                    />
                  </div>
                </div>
                {/* Scroll hint gradient */}
                <div className="absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-background/80 to-transparent pointer-events-none" />
              </div>
            </TimelineTile>

            {/* Personal Section */}
            <TimelineTile
              id="personal"
              year="Beyond"
              title="Personal Journey"
              subtitle="Digital Nomad • Travel Adventures"
              icon="personal"
            >
              <PersonalSection
                embedded
                travelPhotos={[
                  { url: travelImage11, aspectRatio: "square" },
                  { url: travelImage1, aspectRatio: "landscape" },
                  { url: travelImage3, aspectRatio: "portrait" },
                  { url: travelImage4, aspectRatio: "square" },
                  { url: travelImage5, aspectRatio: "portrait" },
                  { url: travelImage6, aspectRatio: "square" },
                  { url: travelImage2, aspectRatio: "landscape" },
                  { url: travelImage8, aspectRatio: "portrait" },
                  { url: travelImage7, aspectRatio: "square" },
                  { url: travelImage10, aspectRatio: "square" },
                  { url: travelImage12, aspectRatio: "square" },
                  { url: travelImage13, aspectRatio: "square" },
                  { url: travelImage14, aspectRatio: "square" },
                  { url: mapImage, aspectRatio: "landscape" },
                ]}
              />
            </TimelineTile>
          </div>
        </div>

        {/* Skills Section */}
        <SkillsSection />

        {/* Impact Dashboard */}
        <ImpactDashboard />

        {/* Contact Section */}
        <ContactSection />
      </div>
    </main>
  );
};

export default Index;
