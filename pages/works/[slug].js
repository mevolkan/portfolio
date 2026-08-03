import ProjectDetail from "../../components/ProjectDetail";
import { getWorkBySlug, getAllWorks } from "../../utils/projects";
import { getImageDims } from "../../utils/imageSize";

const WorkPage = ({ item }) => <ProjectDetail item={item} kind="work" />;

export async function getStaticProps({ params }) {
  const work = getWorkBySlug(params.slug);
  if (!work) return { notFound: true };

  const heroDims = await getImageDims(work.imageSrc);
  const galleryDims = [];
  for (const g of work.gallery || []) {
    galleryDims.push(await getImageDims(g));
  }

  return {
    props: { item: { ...work, heroDims, galleryDims } },
  };
}

export async function getStaticPaths() {
  const paths = getAllWorks().map((w) => ({ params: { slug: w.slug } }));
  return { paths, fallback: false };
}

export default WorkPage;