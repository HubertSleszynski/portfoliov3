import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
//components
import AnimatedText from "../AnimatedText";
import WorkItem from "./Workitem";

const data = [
  {
    href: "https://projectflow-client-three.vercel.app/",
    github: "https://github.com/HubertSleszynski/projectflow",
    category: "fullstack",
    img: "/assets/work/projectflow.png",
    title: "ProjectFlow",
    tech: "Next.js | TypeScript | Tailwind CSS | Express | Prisma | PostgreSQL",
    imageFit: "contain",
  },
  {
    href: "https://gatherly-xi-eight.vercel.app/",
    github: "https://github.com/HubertSleszynski/gatherly",
    category: "fullstack",
    img: "/assets/work/gatherly.webp",
    title: "Gatherly",
    tech: "Next.js | TypeScript | Prisma | PostgreSQL",
  },
  {
    href: "https://cognitive-games-dun.vercel.app/",
    github: "https://github.com/HubertSleszynski/cognitive-games",
    category: "fullstack",
    img: "/assets/work/hrs-cognitive-games-dashboard.png",
    title: "Cognitive Games",
    tech: "Next.js | TypeScript | Tailwind CSS | Prisma | PostgreSQL",
  },
  {
    href: "https://hrs-wfood2024.netlify.app/",
    github: "https://github.com/HubertSleszynski/restaurant-website",
    category: "frontend",
    img: "/assets/work/hrs-wfood.png",
    title: "W'Food",
    tech: "Next.js | Tailwind CSS",
  },
  {
    href: "https://hrs-fitphysique.netlify.app/",
    github: "https://github.com/HubertSleszynski/fit-physique",
    category: "frontend",
    img: "/assets/work/hrs-fitphysique.png",
    title: "FitPhysique",
    tech: "TypeScript | Next.js | Tailwind CSS",
  },
  {
    href: "https://hrs-serene.netlify.app/",
    github: "https://github.com/HubertSleszynski/serene",
    category: "frontend",
    img: "/assets/work/hrs-serene.png",
    title: "Serene",
    tech: "Next.js | Tailwind CSS",
  },
  {
    href: "https://hrs-zenbrew.netlify.app/",
    github: "https://github.com/HubertSleszynski/zenbrew",
    category: "frontend",
    img: "/assets/work/hrs-zenbrew.png",
    title: "Zenbrew",
    tech: "Next.js | Tailwind CSS | GSAP",
  },
  {
    href: "https://hrs-furry-trimz.netlify.app/",
    github: "https://github.com/HubertSleszynski/furry-trimz",
    category: "frontend",
    img: "/assets/work/hrs-furry-trimz.png",
    title: "Furry Trimz",
    tech: "React | Tailwind CSS",
  },
  {
    href: "https://hrs-dancing-knight.netlify.app/",
    github: "https://github.com/HubertSleszynski/Dancing-Knight",
    category: "frontend",
    img: "/assets/work/hrs-dancing-knight.png",
    title: "Dancing Knight",
    tech: "React | SCSS",
  },
  {
    href: "https://hrs-yola.netlify.app/",
    github: "https://github.com/HubertSleszynski/yoga-website",
    category: "frontend",
    img: "/assets/work/hrs-yola.png",
    title: "Yola",
    tech: "React | Tailwind CSS",
  },
  {
    href: "https://hrs-gymme.netlify.app/",
    github: "https://github.com/HubertSleszynski/gymME",
    category: "frontend",
    img: "/assets/work/hrs-gymme.png",
    title: "gymME",
    tech: "React | Tailwind CSS",
  },
  {
    href: "https://hubertsleszynski.github.io/four-logical-games/",
    github: "https://github.com/HubertSleszynski/four-logical-games",
    category: "frontend",
    img: "/assets/work/hrs-four-logical-games.png",
    title: "Logical Games",
    tech: "HTML | CSS | JavaScript",
  },
];

const Work = () => {
  const [tabValue, setTabValue] = useState("all");
  const [visibleItems, setVisibleItems] = useState(6);

  const tabData = [
    { value: "all", label: "All" },
    { value: "frontend", label: "Frontend" },
    { value: "fullstack", label: "Fullstack" },
  ];

  const filteredWork =
    tabValue === "all" ? data : data.filter(item => item.category === tabValue);

  const handleTabChange = value => {
    setTabValue(value);
    setVisibleItems(6);
  };

  const loadMoreItems = () => setVisibleItems(prev => prev + 3);

  return (
    <section className="py-24 min-h-[1000px]" id="work">
      <div className="container mx-auto">
        <Tabs value={tabValue} onValueChange={handleTabChange} className="w-full flex flex-col">
          <div className="flex flex-col xl:flex-row items-center xl:items-start justify-center xl:justify-between mb-[30px]">
            <AnimatedText
              text="My Latest Work"
              textStyle="h2 mb-[30px] xl:mb-0"
            />
            <TabsList className="w-full sm:w-auto h-full mb-[30px] grid-cols-3 gap-1 sm:gap-4">
              {tabData.map((item, index) => (
                <TabsTrigger
                  key={index}
                  value={item.value}
                  className="w-full min-w-0 px-3 sm:w-[120px] sm:px-8"
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <TabsContent value={tabValue} className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-[30px]">
              <AnimatePresence>
                {filteredWork.slice(0, visibleItems).map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <WorkItem {...item} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {visibleItems < filteredWork.length && (
              <div className="flex justify-center mt-12">
                <button onClick={loadMoreItems} className="btn btn-accent">
                  Load More
                </button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Work;
