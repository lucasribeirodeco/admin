import { MCPClient } from "../fetcher.ts";
import type { Theme } from "../theme.ts";

export interface GetProjectThemeInput {
  projectId?: string;
}

export interface UpdateProjectThemeInput {
  projectId?: string;
  theme: Theme;
}

export interface GetOrgThemeInput {
  orgId: number;
}

export interface UpdateOrgThemeInput {
  orgId: number;
  theme: Theme;
}

export const getProjectTheme = (
  input: GetProjectThemeInput,
  init?: RequestInit,
): Promise<Theme | null> =>
  MCPClient.THEME_GET_PROJECT(input, init) as Promise<Theme | null>;

export const updateProjectTheme = (
  input: UpdateProjectThemeInput,
  init?: RequestInit,
): Promise<Theme> =>
  MCPClient.THEME_UPDATE_PROJECT(input, init) as Promise<Theme>;

export const getOrgThemeDirectly = (
  input: GetOrgThemeInput,
  init?: RequestInit,
): Promise<Theme | null> =>
  MCPClient.THEME_GET_ORG(input, init) as Promise<Theme | null>;

export const updateOrgTheme = (
  input: UpdateOrgThemeInput,
  init?: RequestInit,
): Promise<Theme> =>
  MCPClient.THEME_UPDATE_ORG(input, init) as Promise<Theme>;

