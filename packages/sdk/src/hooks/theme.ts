import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getProjectTheme,
  updateProjectTheme,
  getOrgThemeDirectly,
  updateOrgTheme,
  type GetProjectThemeInput,
  type UpdateProjectThemeInput,
  type GetOrgThemeInput,
  type UpdateOrgThemeInput,
} from "../crud/theme.ts";
import { KEYS } from "./api.ts";
import { useSDK } from "./store.tsx";
import { Locator } from "../locator.ts";

export function useProjectTheme(projectId?: string) {
  const { locator } = useSDK();
  const effectiveProjectId = projectId || locator;

  return useQuery({
    queryKey: ["project-theme", effectiveProjectId],
    queryFn: () => getProjectTheme({ projectId: effectiveProjectId }),
    enabled: !!effectiveProjectId,
  });
}

export function useUpdateProjectTheme() {
  const client = useQueryClient();
  const { locator } = useSDK();

  return useMutation({
    mutationFn: (input: UpdateProjectThemeInput) => updateProjectTheme(input),
    onSuccess: (_, variables) => {
      const projectId = variables.projectId || locator;
      client.invalidateQueries({ queryKey: ["project-theme", projectId] });
      
      // Also invalidate workspace theme since it depends on project theme
      const { org } = Locator.parse(locator);
      client.invalidateQueries({ queryKey: KEYS.TEAM_THEME(org) });
    },
  });
}

export function useOrgTheme(orgId?: number) {
  return useQuery({
    queryKey: ["org-theme", orgId],
    queryFn: () => (orgId ? getOrgThemeDirectly({ orgId }) : null),
    enabled: !!orgId,
  });
}

export function useUpdateOrgTheme() {
  const client = useQueryClient();
  const { locator } = useSDK();

  return useMutation({
    mutationFn: (input: UpdateOrgThemeInput) => updateOrgTheme(input),
    onSuccess: (_, variables) => {
      client.invalidateQueries({ queryKey: ["org-theme", variables.orgId] });
      
      // Also invalidate workspace theme since it depends on org theme
      const { org } = Locator.parse(locator);
      client.invalidateQueries({ queryKey: KEYS.TEAM_THEME(org) });
    },
  });
}

