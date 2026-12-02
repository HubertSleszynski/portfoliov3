import Image from "next/image";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const WorkItem = ({ href, category, img, title, tech, github, imageFit }) => {
  const linkHref = github || href;
  const isGithubLink = Boolean(github);

  return (
    <>
      <Link href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} live demo`}>
        <div className="relative overflow-hidden w-full h-[300px] mb-6 p-8 rounded-[30px] flex justify-center items-center bg-[#f4f4f4]">
          <Badge className="bg-primary text-base text-white absolute top-6 left-6 capitalize z-40">
            {category}
          </Badge>
          <Image
            src={img}
            alt={`${title} application preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 33vw"
            quality={85}
            className={`${imageFit === "contain" ? "object-contain p-3" : "object-cover"} hover:scale-105 transition-all duration-500`}
          />
        </div>
      </Link>
      <div className="flex justify-center items-center">
        <div className="flex-1">
          <h3 className="h3">{title}</h3>
          <p className="max-w-[660px] text-base text-primary/60 my-2">{tech}</p>
        </div>
        <Link
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isGithubLink ? `View ${title} source code on GitHub` : `Open ${title} live project`}
          className="bg-accent text-white w-[48px] h-[48px] flex justify-center items-center rounded-full"
        >
          {isGithubLink ? <FaGithub className="text-2xl" /> : <FaExternalLinkAlt className="text-xl" />}
        </Link>
      </div>
    </>
  );
};

export default WorkItem;
