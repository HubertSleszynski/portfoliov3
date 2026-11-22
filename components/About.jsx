import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedText from "./AnimatedText";
import Link from "next/link";

const About = () => {
  return (
    <section className="relative pt-12 pb-24" id="about">
      <div className="container mx-auto h-full">
        <div className="h-full flex justify-center items-center">
          <div className="hidden xl:flex flex-1 pl-8">
            <div className="relative  w-full max-w-[420px]">
              <div className="w-[160px] h-[160px] absolute bg-accent -top-5 -left-5 -z-10"></div>
              <div className="bg-[#e5f8f6] rounded-tl-[8px] rounded-tr-[120px] w-full m-h-[480px] flex justify-center items-end">
                <Image
                  src="/assets/about/img.png"
                  alt=""
                  width={400}
                  height={478}
                  quality={100}
                  priority
                />
              </div>
              <div className="absolute top-2/4 -right-[65px] flex justify-center items-center">
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 10,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  <Image
                    src="/assets/about/shape-1.svg"
                    alt=""
                    width={160}
                    height={160}
                  />
                </motion.div>
                <div className="absolute text-white text-center">
                  <div className="text-5xl font-bold leading-none">3+</div>
                  <div className="text-center leading-none">
                    Years of
                    <br />
                    Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center xl:text-left w-full xl:w-[50%] mx-auto xl:mx-0 flex flex-col gap-6">
            <div>
              <AnimatedText text="My name is Hubert" textStyle="h2 mb-2" />
              <p className="text-lg">Full Stack Developer</p>
            </div>
            <p className="max-w-[680px] mx-auto xl:mx-0 mb-2">
              I build web applications from the interface to the database. My
              work combines React and Next.js on the frontend with Node.js,
              Express, and PostgreSQL on the backend. I enjoy creating clear,
              responsive interfaces, designing practical APIs, and delivering
              features that are reliable, maintainable, and easy to use.
            </p>
            <div className="flex flex-col gap-8 lg:flex-row lg:flex-wrap items-center max-w-max mx-auto xl:mx-0">
              <div className="max-w-max">
                <div className="uppercase font-bold text-primary">Age</div>
                <p>26 Years</p>
              </div>
              <div className="max-w-max">
                <div className="uppercase font-bold text-primary">Live In</div>
                <p>Białystok, Poland</p>
              </div>
              <div className="max-w-max">
                <div className="uppercase font-bold text-primary">Phone</div>
                <p>+48 882 771 289</p>
              </div>
              <div className="max-w-max">
                <div className="uppercase font-bold text-primary">Email</div>
                <p>h.r.sleszynski@gmail.com</p>
              </div>
              <Link
                href="https://github.com/HubertSleszynski"
                className="max-w-max"
                target="_blank"
              >
                <div className="uppercase font-bold text-primary">Github</div>
                <p className="underline hover:text-accent cursor-pointer">
                  HubertSleszynski
                </p>
              </Link>
              <Link
                href="https://linkedin.com/in/hubertsleszynski"
                className="max-w-max"
                target="_blank"
              >
                <div className="uppercase font-bold text-primary ">
                  Linkedin
                </div>
                <p className="underline hover:text-accent cursor-pointer">
                  Hubert Śleszyński
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
