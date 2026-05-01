import { notFound } from "next/navigation"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ProjectDetail } from "@/components/project-detail"
import { getProjectBySlug, projects } from "@/lib/projects"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: `${project.title} — Felipe Martins`,
    description: project.short.pt,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <SmoothScroll>
      <ProjectDetail project={project} />
    </SmoothScroll>
  )
}
