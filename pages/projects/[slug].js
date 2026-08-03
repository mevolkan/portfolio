import ProjectDetail from "../../components/ProjectDetail";
import { getProjectBySlug, getAllPersonalProjects } from "../../utils/projects";
import { getImageDims } from "../../utils/imageSize";

const ProjectPage = ({ item }) => <ProjectDetail item={item} kind="project" />;

export async function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { notFound: true };

  const heroDims = await getImageDims(project.imageSrc);
  const galleryDims = [];
  for (const g of project.gallery || []) {
    galleryDims.push(await getImageDims(g));
  }

  return {
    props: { item: { ...project, heroDims, galleryDims } },
  };
}

export async function getStaticPaths() {
  const paths = getAllPersonalProjects().map((p) => ({
    params: { slug: p.slug },
  }));
  return { paths, fallback: false };
}

export default ProjectPage;