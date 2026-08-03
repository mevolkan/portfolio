import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../Header";
import Footer from "../Footer";
import Cursor from "../Cursor";
import Seo from "../Seo";
import Button from "../Button";
import ImageLightbox from "../ImageLightbox";
import { useIsomorphicLayoutEffect } from "../../utils";
import { stagger } from "../../animations";
import { resolveImage } from "../../utils/projects";
import { aspectRatio } from "../../utils/imageDims";
import data from "../../data/portfolio.json";

const ProjectDetail = ({ item, kind }) => {
  const text = useRef();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useIsomorphicLayoutEffect(() => {
    stagger([text.current], { y: 30 }, { y: 0 });
  }, []);

  if (!item) return null;

  const isWork = kind === "work";
  const basePath = `/${kind}s`;
  const heroImage = resolveImage(item.imageSrc);
  const gallery = (item.gallery || []).map(resolveImage).filter(Boolean);
  const heroDims = item.heroDims || { width: 1600, height: 900 };
  const galleryDims = item.galleryDims || [];
  const technologies = (item.technologies || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const siteUrl = (data.siteUrl || "").replace(/\/$/, "");
  const liveUrl = item.url
    ? /^https?:\/\//.test(item.url)
      ? item.url
      : `https://${item.url}`
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    description: item.description,
    text: item.summary,
    url: `${siteUrl}${basePath}/${item.slug}`,
    image: heroImage ? `${siteUrl}${heroImage}` : undefined,
    dateCreated: item.year ? `${item.year}-01-01` : undefined,
    keywords: item.technologies,
  };

  const openLightbox = (i) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  const galleryRest = gallery.slice(1);

  return (
    <>
      <Seo
        title={item.title}
        description={item.summary || item.description}
        path={`${basePath}/${item.slug}`}
        image={heroImage}
        type="article"
        jsonLd={jsonLd}
      />
      {data.showCursor && <Cursor />}
      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        <div className="mt-10">
          <Link href={basePath} legacyBehavior>
            <a className="text-sm opacity-50 link">
              ← All {isWork ? "work" : "projects"}
            </a>
          </Link>

          <div className="mt-5">
            <h1
              ref={text}
              className="text-4xl mob:text-3xl laptop:text-6xl text-bold"
            >
              {item.title}
            </h1>
            <h2 className="mt-2 text-xl opacity-50 laptop:text-2xl">
              {item.description}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              {item.year && (
                <span className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800">
                  {item.year}
                </span>
              )}
              {item.status && (
                <span className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800">
                  {item.status}
                </span>
              )}
              {liveUrl && (
                <Button
                  onClick={() =>
                    window.open(liveUrl, "_blank", "noopener,noreferrer")
                  }
                  type="primary"
                >
                  Visit live site ↗
                </Button>
              )}
            </div>
          </div>

          {heroImage && (
            <div
              className="relative w-full rounded-lg shadow-lg overflow-hidden mt-10 cursor-zoom-in link"
              style={{ aspectRatio: aspectRatio(heroDims.width, heroDims.height) }}
              onClick={() => openLightbox(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openLightbox(0);
              }}
            >
              <Image
                src={heroImage}
                alt={`${item.title} screenshot`}
                fill
                sizes="100vw"
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          <div className="flex flex-col gap-10 mt-10 laptop:flex-row">
            <div className="flex-1">
              <h2 className="text-2xl text-bold">About this project.</h2>
              <p className="mt-4 text-xl leading-relaxed opacity-80 whitespace-pre-line laptop:text-2xl">
                {item.summary || item.description}
              </p>
            </div>
            <aside className="w-full laptop:w-80 shrink-0">
              <div className="p-6 rounded-lg bg-slate-100 dark:bg-slate-900">
                <h3 className="text-xl text-bold">Details</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {item.year && (
                    <div>
                      <dt className="opacity-50">Year</dt>
                      <dd>{item.year}</dd>
                    </div>
                  )}
                  {technologies.length > 0 && (
                    <div>
                      <dt className="opacity-50">Technologies</dt>
                      <dd className="flex flex-wrap gap-2 mt-1">
                        {technologies.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 text-xs rounded-full bg-slate-200 dark:bg-slate-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                  {item.status && (
                    <div>
                      <dt className="opacity-50">Status</dt>
                      <dd>{item.status}</dd>
                    </div>
                  )}
                  {liveUrl && (
                    <div>
                      <dt className="opacity-50">Live site</dt>
                      <dd>
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link break-all"
                        >
                          {liveUrl.replace(/^https?:\/\//, "")}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </aside>
          </div>

          {galleryRest.length > 0 && (
            <div className="grid grid-cols-1 gap-6 mt-10 tablet:grid-cols-2">
              {galleryRest.map((image, i) => {
                const dims = galleryDims[i + 1] || { width: 1600, height: 900 };
                return (
                  <div
                    key={i}
                    className="relative w-full rounded-lg overflow-hidden cursor-zoom-in link"
                    style={{
                      aspectRatio: aspectRatio(dims.width, dims.height),
                    }}
                    onClick={() => openLightbox(i + 1)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") openLightbox(i + 1);
                    }}
                  >
                    <Image
                      src={image}
                      alt={`${item.title} screenshot ${i + 2}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                );
              })}
            </div>
          )}

          <ImageLightbox
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            images={gallery.length ? gallery : [heroImage]}
            initialIndex={lightboxIndex}
          />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default ProjectDetail;