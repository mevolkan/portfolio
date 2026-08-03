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
import { getWorkBySlug, getAllWorks, resolveImage } from "../../utils/projects";
import data from "../../data/portfolio.json";

const Work = ({ work }) => {
  const router = useRouter();
  const text = useRef();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useIsomorphicLayoutEffect(() => {
    stagger([text.current], { y: 30 }, { y: 0 });
  }, []);

  if (!work) return null;

  const heroImage = resolveImage(work.imageSrc);
  const gallery = (work.gallery || []).map(resolveImage).filter(Boolean);
  const technologies = (work.technologies || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const siteUrl = (data.siteUrl || "").replace(/\/$/, "");
  const liveUrl = work.url
    ? /^https?:\/\//.test(work.url)
      ? work.url
      : `https://${work.url}`
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: work.title,
    description: work.description,
    url: `${siteUrl}/works/${work.slug}`,
    image: heroImage ? `${siteUrl}${heroImage}` : undefined,
    dateCreated: work.year ? `${work.year}-01-01` : undefined,
    keywords: work.technologies,
  };

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <>
      <Seo
        title={work.title}
        description={work.description}
        path={`/works/${work.slug}`}
        image={heroImage}
        type="article"
        jsonLd={jsonLd}
      />
      {data.showCursor && <Cursor />}
      <div className={`container mx-auto mb-10 ${data.showCursor && "cursor-none"}`}>
        <Header isBlog />
        <div className="mt-10">
          <Link href="/works" legacyBehavior>
            <a className="text-sm opacity-50 link">← All work</a>
          </Link>

          <div className="mt-5">
            <h1 ref={text} className="text-4xl mob:text-3xl laptop:text-6xl text-bold">
              {work.title}
            </h1>
            <h2 className="mt-2 text-xl opacity-50 laptop:text-2xl">
              {work.description}
            </h2>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              {work.year && (
                <span className="px-3 py-1 text-sm rounded-full bg-slate-200 dark:bg-slate-800">
                  {work.year}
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
                alt={`${work.title} screenshot`}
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
                    alt={`${work.title} screenshot ${i + 1}`}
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
  const work = getWorkBySlug(params.slug);
  return { props: { work: work || null }, notFound: !work };
}

export async function getStaticPaths() {
  const paths = getAllWorks().map((w) => ({ params: { slug: w.slug } }));
  return { paths, fallback: false };
}

export default Work;