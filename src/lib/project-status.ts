// Color de cada estado de proyecto. Los textos de estado están en src/i18n/ui.ts.
import type { Project } from "@/data/projects";

export const statusColor: Record<Project["status"], string> = {
  completed: "text-accent",
  "in-progress": "text-accent-2",
  planned: "text-muted",
};
