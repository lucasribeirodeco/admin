import { useMemo } from "react";
import { useParams } from "react-router";
import { useTrackNativeViewVisit, useSDK, type View } from "@deco/sdk";
import { useCurrentTeam } from "../sidebar/team-selector.tsx";
import { ThemeEditorView } from "./theme-editor-view.tsx";

export function ThemeEditorResourceList() {
  const { project } = useParams<{ org: string; project?: string }>();
  const { locator } = useSDK();
  const team = useCurrentTeam();
  
  // If we have a project, it's project-level theme editing
  // Otherwise, it's org-level
  const mode = project ? "project" : "org";

  // Track visit like Documents so it appears in Recents and can be pinned
  const projectKey = typeof locator === "string" ? locator : undefined;
  const themeViewId = useMemo(() => {
    const views = (team?.views ?? []) as View[];
    const view = views.find((v) => v.title === "Theme Editor");
    return view?.id;
  }, [team?.views]);

  useTrackNativeViewVisit({
    viewId: themeViewId || "theme-editor-fallback",
    viewTitle: "Theme Editor",
    viewIcon: "palette",
    viewPath: `/${projectKey}/theme-editor`,
    projectKey,
  });

  return <ThemeEditorView mode={mode} />;
}

