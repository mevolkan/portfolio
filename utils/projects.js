import data from "../data/portfolio.json";

export function resolveImage(src) {
  if (!src) return null;
  if (/^(https?:)?\/\//.test(src)) return src;
  return `/images/${src}.webp`;
}

export function getAllWorks() {
  return (data.works || [])
    .map((work) => ({ type: "work", ...work }))
    .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
}

export function getAllPersonalProjects() {
  return (data.projects || []).map((project) => ({
    type: "project",
    ...project,
  }));
}

export function getAllProjects() {
  return [...getAllWorks(), ...getAllPersonalProjects()];
}

export function getWorkBySlug(slug) {
  return getAllWorks().find((w) => w.slug === slug);
}

export function getProjectBySlug(slug) {
  return getAllPersonalProjects().find((p) => p.slug === slug);
}

export function getProjectBySlugEither(slug) {
  return getAllProjects().find((p) => p.slug === slug);
}