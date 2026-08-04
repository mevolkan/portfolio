import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { resolveImage } from "../../utils/projects";

const PAGE = 6;

const WorkCarousel = ({ works }) => {
  const [start, setStart] = useState(0);
  const total = works.length;
  const visible = works.slice(start, start + PAGE);

  const prev = () => setStart((s) => Math.max(0, s - PAGE));
  const next = () => setStart((s) => Math.min(total - 1, s + PAGE));

  return (
    <div className="relative">
      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 laptop:grid-cols-3">
        {visible.map((work) => (
          <Link key={work.id} href={`/works/${work.slug}`} legacyBehavior>
            <a className="p-2 overflow-hidden rounded-lg laptop:p-4 link">
              <div
                className="relative overflow-hidden transition-all duration-300 ease-out rounded-lg"
                style={{ height: "220px" }}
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
              <p className="mt-1 text-sm opacity-60">
                {work.technologies}
                {work.year ? ` | ${work.year}` : ""}
              </p>
              <span className="link">View details →</span>
            </a>
          </Link>
        ))}
      </div>

      {total > PAGE && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={prev}
            disabled={start === 0}
            aria-label="Previous works"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 hover:scale-105 disabled:opacity-30 link text-2xl"
          >
            ‹
          </button>
          <span className="text-sm opacity-50">
            {Math.floor(start / PAGE) + 1} / {Math.ceil(total / PAGE)}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={start + PAGE >= total}
            aria-label="Next works"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 hover:scale-105 disabled:opacity-30 link text-3xl"
          >
            ›
          </button>
        </div>
      )}

      <div className="mt-6">
        <Link href="/works" legacyBehavior>
          <a className="inline-block text-sm opacity-50 link">
            View all work →
          </a>
        </Link>
      </div>
    </div>
  );
};

export default WorkCarousel;