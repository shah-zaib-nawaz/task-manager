import Link from "next/link";
import { getProjects } from "@/db/queries";
import { ProjectForm } from "@/components/projects/project-form";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ProjectActions } from "@/components/projects/project-actions";

export default async function ProjectsPage() {
  const allProjects = await getProjects();

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold">My Projects</h1>

      {/* The create form */}
      <div className="mt-8 rounded-lg border p-6">
        <h2 className="mb-4 text-lg font-semibold">Create a new project</h2>
        <ProjectForm />
      </div>

      {/* The list of projects */}
      <div className="mt-10 space-y-4">
        {allProjects.length === 0 ? (
          <p className="text-muted-foreground">
            No projects yet. Create your first one above!
          </p>
        ) : (
          allProjects.map((project) => (
            <Card key={project.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <CardTitle>
                  <Link
                    href={`/projects/${project.id}`}
                    className="hover:underline"
                  >
                    {project.name}
                  </Link>
                </CardTitle>
                <ProjectActions project={project} />
              </CardHeader>
              {project.description && (
                <CardContent className="text-muted-foreground">
                  {project.description}
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </main>
  );
}
