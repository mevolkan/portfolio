import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Cursor from "../../components/Cursor";
import Seo from "../../components/Seo";
import { useIsomorphicLayoutEffect } from "../../utils";
import { stagger } from "../../animations";
import { getAllWorks, resolveImage } from "../../utils/projects";
import data from "../../data/portfolio.json";

const ALL = "All";

const Works = () => {
  const workRef = useRef();
  const [tag, setTag] = useState(ALL);

  useIsomorphicLayoutEffect(() => {
    stagger([workRef.current], { y: 40 }, { y: 0 });
  }, []);

  const works = getAllWorks();

  const tags = [ALL, ...new Set(works.flatMap((w) => w.tags || []))].sort(
    (a, b) => (a === ALL ? -1 : b === ALL ? 1 : a.localeCompare(b))
  );

  const filtered =
    tag === ALL ? works : works.filter((w) => (w.tags || []).includes(tag));

  return (
    <>
      <Seo
        title="Client Work"
        description={`Selected client work by ${data.name}, a software engineer based in Nairobi, Kenya.`}
        path="/works"
      />
      {data.showCursor && <Cursor />}
      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        <div className="mt-10">
          <h1 ref={workRef} className="text-6xl mob:p-2 text-bold laptop:text-8xl">
            Client Work.
          </h1>
          <p className="mt-2 text-xl opacity-50 laptop:text-2xl">
            Selected client projects in web design, development & engineering.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`px-3 py-1 text-sm rounded-full transition-all duration-200 link ${
                  tag === t
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-slate-200 text-black hover:bg-slate-300 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 mt-10 laptop:mt-16 tablet:grid-cols-2 laptop:grid-cols-3">
            {filtered.map((work) => (
              <Link key={work.id} href={`/works/${work.slug}`} legacyBehavior>
                <a className="p-2 overflow-hidden rounded-lg laptop:p-4 link">
                  <div
                    className="relative overflow-hidden transition-all duration-300 ease-out rounded-lg"
                    style={{ height: "240px" }}
                  >
                    <Image
                      alt={work.title}
                      src={resolveImage(work.imageSrc)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-all duration-300 ease-out hover:scale-110"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <h1 className="mt-4 text-3xl font-medium">{work.title}</h1>
                  <h2 className="text-xl opacity-50">{work.description}</h2>
                  {work.technologies && (
                    <p className="mt-1 text-sm opacity-60">
                      {work.technologies} | {work.year}
                    </p>
                  )}
                  {work.tags && work.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {work.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-xs rounded-full bg-slate-200 dark:bg-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="link">View details →</span>
                </a>
              </Link>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Works;