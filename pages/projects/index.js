import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Cursor from "../../components/Cursor";
import Seo from "../../components/Seo";
import { useIsomorphicLayoutEffect } from "../../utils";
import { stagger } from "../../animations";
import { getAllWorks, getAllPersonalProjects, resolveImage } from "../../utils/projects";
import data from "../../data/portfolio.json";

const Projects = () => {
  const workRef = useRef();
  const projectRef = useRef();

  useIsomorphicLayoutEffect(() => {
    stagger([workRef.current, projectRef.current], { y: 40 }, { y: 0 }, 0.15);
  }, []);

  const works = getAllWorks();
  const projects = getAllPersonalProjects();

  const renderCards = (items, title, ref, emptyMsg) => (
    <div ref={ref} className="mt-10">
      <h1 className="text-2xl text-bold">{title}</h1>
      {items.length === 0 ? (
        <p className="mt-4 text-xl opacity-50">{emptyMsg}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 mt-5 laptop:mt-10 tablet:grid-cols-2 laptop:grid-cols-3">
          {items.map((item) => (
            <Link key={item.id} href={`/${item.type}s/${item.slug}`} legacyBehavior>
              <a className="p-2 overflow-hidden rounded-lg laptop:p-4 link">
                <div
                  className="relative overflow-hidden transition-all duration-300 ease-out rounded-lg"
                  style={{ height: "240px" }}
                >
                  <Image
                    alt={item.title}
                    src={resolveImage(item.imageSrc)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-all duration-300 ease-out hover:scale-110"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <h1 className="mt-4 text-3xl font-medium">{item.title}</h1>
                <h2 className="text-xl opacity-50">{item.description}</h2>
                {item.technologies && (
                  <p className="mt-1 text-sm opacity-60">
                    {item.technologies}
                    {item.year ? ` | ${item.year}` : ""}
                  </p>
                )}
                <span className="link">View details →</span>
              </a>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      <Seo
        title="Work & Projects"
        description={`Selected client work and personal projects by ${data.name}, a software engineer based in Nairobi, Kenya.`}
        path="/projects"
      />
      {data.showCursor && <Cursor />}
      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        <div className="mt-10">
          <h1 className="text-6xl mob:p-2 text-bold laptop:text-8xl">
            Work & Projects.
          </h1>
          <p className="mt-2 text-xl opacity-50 laptop:text-2xl">
            Selected client work and personal projects in web design, development & engineering.
          </p>

          {renderCards(
            works,
            "Client Work.",
            workRef,
            "No client work yet."
          )}
          {renderCards(
            projects,
            "Personal Projects.",
            projectRef,
            "No personal projects yet."
          )}
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Projects;