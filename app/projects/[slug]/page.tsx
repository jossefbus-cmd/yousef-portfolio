import { ProjectDetailScreen } from "../../../frontend/src/features/project-detail/integration";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailScreen slug={slug} />;
}
