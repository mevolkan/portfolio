import { useRef, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Cursor from "../../components/Cursor";
import Seo from "../../components/Seo";
import Button from "../../components/Button";
import ImageLightbox from "../../components/ImageLightbox";
import { useIsomorphicLayoutEffect } from "../../utils";
import { stagger } from "../../animations";
import { getProjectBySlug, getAllPersonalProjects, resolveImage } from "../../utils/projects";
import data from "../../data/portfolio.json";

const Project = ({ project }) => {
  const router = useRouter();
  const text = useRef();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useIsomorphicLayoutEffect(() => {
    stagger([text.current], { y: 30 }, { y: 0 });
  }, []);

  if (!project) return null;

  const heroImage = resolveImage(project.imageSrc);
  const gallery = (project.gallery || []).map(resolveImage).filter(Boolean);
  const technologies = (project.technologies || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const siteUrl = (data.siteUrl || "").replace(/\/$/, "");
  const liveUrl = project.url
    ? /^https?:\/\//.test(project.url)
      ? project.url
      : `https://${project.url}`
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${siteUrl}/projects/${project.slug}`,
    image: heroImage ? `${siteUrl}${heroImage}` : undefined,
    dateCreated: project.year ? `${project.year}-01-01` : undefined,
    keywords: project.technologies,
  };

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <>
      <Seo
        title={project.title}
        description={project.description}
        path={`/projects/${project.slug}`}
        image={heroImage}
        type="article"
        jsonLd={jsonLd}
      />
      {data.showCursor && <Cursor />}
      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        <div className="mt-10">
          <Link href="/projects" legacyBehavior>
            <a className="text-sm opacity-50 link">← All projects</a>
          </Link>

          <div className="mt-5">
            <h1 ref={text} className="text-4xl mob:text-3xl laptop:text-6xl text-bold">
              {project.title}
            </h1>
            <h2 className="mt-2 text-xl opacity-50 laptop:text-2xl">
              {project.description}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              {project.status && (
                <span className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800">
                  {project.status}
                </span>
              )}
              {project.year && (
                <span className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800">
                  {project.year}
                </span>
              )}
              {liveUrl && (
                <Button
                  onClick={() => window.open(liveUrl, "_blank", "noopener,noreferrer")}
                  type="primary"
                >
                  Visit live site ↗
                </Button>
              )}
            </div>

            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {heroImage && (
            <div
              className="relative w-full h-96 rounded-lg shadow-lg overflow-hidden mt-10 cursor-zoom-in link"
              onClick={() => openLightbox(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openLightbox(0);
              }}
            >
              <Image
                src={heroImage}
                alt={`${project.title} screenshot`}
                fill
                sizes="100vw"
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          {gallery.length > 1 && (
            <div className="grid grid-cols-1 gap-4 mt-10 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((image, i) => (
                <div
                  key={i}
                  className="relative w-full rounded-lg overflow-hidden cursor-zoom-in link"
                  style={{ height: "280px" }}
                  onClick={() => openLightbox(i)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") openLightbox(i);
                  }}
                >
                  <Image
                    src={image}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          )}

          <ImageLightbox
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            images={gallery.length ? gallery : (heroImage ? [heroImage] : [])}
            initialIndex={lightboxIndex}
          />
        </div>
        <Footer />
      </div>
    </>
  );
};

export async function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug);
  return { props: { project: project || null }, notFound: !project };
}

export async function getStaticPaths() {
  const paths = getAllPersonalProjects().map((p) => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
}

export default Project;