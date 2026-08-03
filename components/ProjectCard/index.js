import Image from "next/image";
import React from "react";
import Link from "next/link";

const ProjectContent = ({ img, name, description, status }) => (
  <>
    <div
      className="relative overflow-hidden transition-all duration-300 ease-out rounded-lg mob:h-auto"
      style={{ height: "300px" }}
    >
      <Image
        alt={name}
        src={!img?.startsWith("http") ? `/images/${img}.webp` : img}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        style={{ objectFit: "cover" }}
      />
    </div>
    <h1 className="mt-5 text-3xl font-medium">
      {name ? name : "Project Name"}
    </h1>
    <h2 className="text-xl opacity-50">
      {description ? description : "Description"}
    </h2>
    <p>{status ? status : "Status"}</p>
    <span>🔗  {name ? name : "#"}</span>
  </>
);

const ProjectCard = ({ img, name, description, status, onClick, href }) => {
  if (href) {
    return (
      <Link href={href} legacyBehavior>
        <a className="p-2 overflow-hidden rounded-lg laptop:p-4 first:ml-0 link">
          <ProjectContent img={img} name={name} description={description} status={status} />
        </a>
      </Link>
    );
  }
  return (
    <div
      className="p-2 overflow-hidden rounded-lg laptop:p-4 first:ml-0 link"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
    >
      <ProjectContent img={img} name={name} description={description} status={status} />
    </div>
  );
};

export default ProjectCard;