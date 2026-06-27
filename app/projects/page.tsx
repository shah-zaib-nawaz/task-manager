import Link from "next/link";

import { getProjects } from "@/db/queries";
import { ProjectForm } from "@/components/projects/project-form";
import { ProjectActions } from "@/components/projects/project-actions";
import { ArrowLeft } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

export default async function ProjectsPage() {
  const allProjects = await getProjects();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {/* Hero */}
      <section className="mb-12 text-center">
        {/* Back button */}
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>

        <h1 className="mt-4 text-4xl font-bold tracking-tight">
          My Projects
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Organize your work, track progress, and manage tasks efficiently in
          one place.
        </p>
      </section>

      {/* Create Project Card */}
      <Card className="mb-12 border-2 shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl">
            Create a New Project
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Give your project a name and optional description to get started.
          </p>
        </CardHeader>

        <CardContent>
          <ProjectForm />
        </CardContent>
      </Card>

      {/* Projects List */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Your Projects ({allProjects.length})
          </h2>
        </div>

        {allProjects.length === 0 ? (
          <Card className="py-16">
            <CardContent className="text-center">
              <div className="space-y-3">
                <div className="text-5xl">📂</div>

                <h3 className="text-xl font-semibold">
                  No projects yet
                </h3>

                <p className="text-muted-foreground">
                  Create your first project above to start managing tasks.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {allProjects.map((project) => (
              <Card
                key={project.id}
                className="transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl">
                      <Link
                        href={`/projects/${project.id}`}
                        className="transition-colors hover:text-primary"
                      >
                        {project.name}
                      </Link>
                    </CardTitle>

                    {project.description && (
                      <p className="mt-3 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                  </div>

                  <ProjectActions project={project} />
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}