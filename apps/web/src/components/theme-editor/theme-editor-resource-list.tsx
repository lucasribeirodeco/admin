import { useParams } from "react-router";
import { ThemeEditorView } from "./theme-editor-view.tsx";

export function ThemeEditorResourceList() {
  const { project } = useParams<{ org: string; project?: string }>();
  
  // If we have a project, it's project-level theme editing
  // Otherwise, it's org-level
  const mode = project ? "project" : "org";

  return <ThemeEditorView mode={mode} />;
}

