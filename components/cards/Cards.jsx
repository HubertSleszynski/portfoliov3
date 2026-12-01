"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaFigma,
  FaNpm,
  FaYarn,
  FaDocker 
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiVite,
  SiExpress,
  SiPostgresql,
  SiPostman,
  SiPrisma  
} from "react-icons/si";
import {
  BiLogoVisualStudio,
  BiLogoFirebase
} from "react-icons/bi";

import Card from "./Card";

const journey = [
  {
    type: "experience",
    company: "Rhapsody",
    logoUrl: "/assets/journey/experience/rhapsodymedia.svg",
    position: "Frontend Developer",
    duration: "Sep 2024 - Nov 2026",
    description:
      "Working with the Ceros SDK and building e-commerce experiences on Shopify, while developing responsive web interfaces in React and Next.js focused on performance and usability.",
  },
  {
    type: "experience",
    company: "Inn-Tek",
    logoUrl: "/assets/journey/experience/inntek.png",
    position: "Junior Full Stack Developer",
    duration: "Mar 2023 - Mar 2024",
    description:
      "Developed and maintained web applications, implementing APIs, enhancing existing features, and building modular components with a focus on software testing and continuous code improvement.",
  },
  {
    type: "skill",
    name: "Frontend",
    icon: <FaHtml5 />,
    icons: [
      { icon: <FaHtml5 />, label: "HTML5" },
      { icon: <FaCss3Alt />, label: "CSS3" },
      { icon: <FaSass />, label: "Sass" },
      { icon: <SiTailwindcss />, label: "Tailwind" },
      { icon: <SiJavascript />, label: "Javascript" },
      { icon: <SiTypescript />, label: "Typescript" },
      { icon: <FaReact />, label: "React" },
      { icon: <SiNextdotjs />, label: "Next.js" },

    ],
    duration: "",
    description: "",
  },
  {
    type: "skill",
    name: "Backend",
    icon: <FaHtml5 />,
    icons: [
            { icon: <FaNodeJs />, label: "Node.js" },
      { icon: <SiExpress  />, label: "Express.js" },
      { icon: <SiPostgresql />, label: "PostgreSQL" },
      { icon: <SiPrisma  />, label: "Prisma" },
      { icon: <BiLogoFirebase />, label: "Firebase" },
    ],
    duration: "",
    description:
      "",
  },
  {
    type: "skill",
    name: "Tools",
    icon: <FaHtml5 />,
    icons: [
      { icon: <BiLogoVisualStudio />, label: "VS Code" },
      { icon: <FaGitAlt />, label: "Git" },
      { icon: <FaGithub />, label: "Github" },
      { icon: <SiVite />, label: "Vite" },
      { icon: <FaNpm />, label: "Npm" },
      { icon: <FaYarn />, label: "Yarn" },
      { icon: <FaDocker />, label: "Docker" },
      { icon: <FaFigma />, label: "Figma" },
      { icon: <SiPostman />, label: "Postman" },
    ],
    duration: "",
    description:
      "",
  },
  {
    type: "education",
    institution: "University of Lomza",
    logoUrl: "/assets/journey/education/al.svg",
    qualification: "Master's degree",
    duration: "Mar 2025 - Jun 2026",
    description:
      "Focused on system architecture, data analysis, and machine learning during my Master's in Computer Science, honing my ability to design complex systems and work with large datasets.",
  },
  {
    type: "education",
    institution: "University of Lomza",
    logoUrl: "/assets/journey/education/al.svg",
    qualification: "Bachelor's degree",
    duration: "Oct 2020 - Feb 2024",
    description:
      "Built a strong foundation in programming, algorithms, and software development through a Bachelor's in Computer Science, emphasizing hands-on problem-solving.",
  },
  {
    type: "certifications",
    company: "Shopify",
    logoUrl: "/assets/journey/certifications/shopify.svg",
    course: "Shopify Development Fundamentals",
    duration: "Feb 2025",
    description:
      "Certified in Shopify Development Fundamentals, covering store setup, theme customization, app integration, and UX optimization.",
  },
  {
    type: "certifications",
    company: "British Council",
    logoUrl: "/assets/journey/certifications/british-council.svg",
    course: "EnglishScore",
    duration: "Mar 2024",
    description:
      "Earned an English language certification, strengthening written and spoken communication and boosting confidence in professional and daily interactions.",
  },
];

const Cards = () => {
  return (
    <Tabs
      defaultValue="experience"
      className="w-full flex flex-col items-center"
    >
      <TabsList className="max-w-max mb-[30px] sm:grid-cols-4">
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="education">Education</TabsTrigger>
        <TabsTrigger value="certifications">Certifications</TabsTrigger>
      </TabsList>
      <TabsContent value="experience" className="w-full">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {journey
              .filter(item => item.type === "experience")
              .map((item, index) => (
                <Card key={index} {...item} />
              ))}
          </motion.div>
        </AnimatePresence>
      </TabsContent>
      <TabsContent value="skills" className="w-full">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {journey
              .filter(item => item.type === "skill")
              .map((item, index) => (
                <Card key={index} {...item} />
              ))}
          </motion.div>
        </AnimatePresence>
      </TabsContent>
      <TabsContent value="education" className="w-full">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {journey
              .filter(item => item.type === "education")
              .map((item, index) => (
                <Card key={index} {...item} />
              ))}
          </motion.div>
        </AnimatePresence>
      </TabsContent>
      <TabsContent value="certifications" className="w-full">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {journey
              .filter(item => item.type === "certifications")
              .map((item, index) => (
                <Card key={index} {...item} />
              ))}
          </motion.div>
        </AnimatePresence>
      </TabsContent>
    </Tabs>
  );
};

export default Cards;
