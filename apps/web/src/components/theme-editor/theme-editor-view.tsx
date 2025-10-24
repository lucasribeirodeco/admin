import { useMemo, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DEFAULT_THEME,
  THEME_VARIABLES,
  type ThemeVariable,
  useSDK,
  useProjectTheme,
  useUpdateProjectTheme,
  useOrgTheme,
  useUpdateOrgTheme,
  type Theme,
} from "@deco/sdk";
import { Button } from "@deco/ui/components/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@deco/ui/components/card.tsx";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@deco/ui/components/form.tsx";
import { Input } from "@deco/ui/components/input.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@deco/ui/components/tabs.tsx";
import { Spinner } from "@deco/ui/components/spinner.tsx";
import { toast } from "@deco/ui/components/sonner.tsx";
import { Icon } from "@deco/ui/components/icon.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@deco/ui/components/tooltip.tsx";
import { useCurrentTeam } from "../sidebar/team-selector.tsx";
import { ThemePreview } from "./theme-preview.tsx";
import { ColorPicker } from "./color-picker.tsx";
import { useSetThreadContextEffect } from "../decopilot/thread-context-provider.tsx";
import { PresetSelector } from "./preset-selector.tsx";
import type { ThemePreset } from "./theme-presets.ts";

interface ThemeEditorFormValues {
  themeVariables: Record<string, string | undefined>;
}

const themeEditorSchema = z.object({
  themeVariables: z.record(z.string(), z.string().optional()),
});

interface ThemeVariableInputProps {
  variable: {
    key: ThemeVariable;
    value: string;
    isDefault: boolean;
    defaultValue: string;
  };
  onChange: (value: string) => void;
}

function ThemeVariableInput({ variable, onChange }: ThemeVariableInputProps) {
  return (
    <div className="flex flex-col gap-4 p-6 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
      <div className="flex items-start justify-between gap-3 min-h-[2.5rem]">
        <div className="text-sm font-semibold capitalize leading-tight">
          {variable.key.replace("--", "").replace(/-/g, " ")}
        </div>
        {variable.isDefault && (
          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md font-medium shrink-0">
            Default
          </div>
        )}
      </div>
      <ColorPicker
        value={variable.value}
        defaultValue={variable.defaultValue}
        isDefault={variable.isDefault}
        onChange={onChange}
        onReset={() => onChange("")}
      />
    </div>
  );
}

interface ThemeFormProps {
  colorGroups: Array<{
    name: string;
    variables: Array<{
      key: ThemeVariable;
      value: string;
      isDefault: boolean;
      defaultValue: string;
    }>;
  }>;
  handleVariableChange: (key: ThemeVariable, value: string) => void;
  onSubmit: (data: ThemeEditorFormValues) => Promise<void>;
  isUpdating: boolean;
  form: ReturnType<typeof useForm<ThemeEditorFormValues>>;
  saveButtonText: string;
  extraActions?: React.ReactNode;
}

function ThemeForm({
  colorGroups,
  handleVariableChange,
  onSubmit,
  isUpdating,
  form,
  saveButtonText,
  extraActions,
}: ThemeFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-12">
        {colorGroups.map((group) => (
          <div key={group.name} className="space-y-6">
            <div className="flex items-center gap-2 pb-2 px-6">
              <h3 className="text-xl font-semibold text-foreground">{group.name}</h3>
              <div className="flex-1 h-px bg-border" />
            </div>
            <div className="grid grid-cols-4 gap-2 px-6">
              {group.variables.map((variable) => (
                <ThemeVariableInput
                  key={variable.key}
                  variable={variable}
                  onChange={(value) => handleVariableChange(variable.key, value)}
                />
              ))}
            </div>
          </div>
        ))}
        {extraActions && (
          <div className="flex gap-3 pt-6 border-t px-6">
            {extraActions}
          </div>
        )}
      </form>
    </Form>
  );
}

interface ThemeEditorProps {
  mode: "org" | "project";
}

export function ThemeEditorView({ mode }: ThemeEditorProps) {
  const { locator } = useSDK();
  const team = useCurrentTeam();
  const [activeTab, setActiveTab] = useState<"org" | "project">("org");
  const [selectedPresetId, setSelectedPresetId] = useState<string>();
  
  // Fetch themes
  const orgId = typeof team?.id === "number" ? team.id : undefined;
  const { data: orgTheme, isLoading: isLoadingOrgTheme } = useOrgTheme(orgId);
  const { data: projectTheme, isLoading: isLoadingProjectTheme } = useProjectTheme(locator);
  
  // Mutations
  const updateOrgThemeMutation = useUpdateOrgTheme();
  const updateProjectThemeMutation = useUpdateProjectTheme();

  const isOrgMode = activeTab === "org";
  const currentTheme = isOrgMode ? orgTheme : projectTheme;
  const isUpdating = isOrgMode ? updateOrgThemeMutation.isPending : updateProjectThemeMutation.isPending;
  const isLoading = isOrgMode ? isLoadingOrgTheme : isLoadingProjectTheme;

  const form = useForm<ThemeEditorFormValues>({
    resolver: zodResolver(themeEditorSchema),
    defaultValues: {
      themeVariables: currentTheme?.variables ?? {},
    },
  });

  // Update form when theme changes
  useEffect(() => {
    form.reset({
      themeVariables: currentTheme?.variables ?? {},
    });
  }, [currentTheme, form]);

  const variables = useMemo(() => {
    const formValues = form.watch("themeVariables");
    return THEME_VARIABLES.map((key) => ({
      key,
      value: String(formValues[key] || ""),
      isDefault: !formValues[key],
      defaultValue: DEFAULT_THEME.variables?.[key] || "",
    }));
  }, [form.watch("themeVariables")]);

  // Organize variables into semantic groups - prioritized by importance
  const colorGroups = useMemo(() => {
    const groupMap: Record<string, ThemeVariable[]> = {
      "Brand Colors": ["--primary", "--primary-foreground", "--primary-light", "--primary-dark"],
      "Base Colors": ["--background", "--foreground"],
      "Interactive Elements": ["--accent", "--accent-foreground", "--secondary", "--secondary-foreground"],
      "Cards & Surfaces": ["--card", "--card-foreground", "--border", "--input"],
      "Feedback Colors": [
        "--destructive",
        "--destructive-foreground",
        "--success",
        "--success-foreground",
        "--warning",
        "--warning-foreground",
      ],
      "Sidebar": [
        "--sidebar",
        "--sidebar-foreground",
        "--sidebar-accent",
        "--sidebar-accent-foreground",
        "--sidebar-border",
        "--sidebar-ring",
      ],
      "Advanced": ["--popover", "--popover-foreground", "--muted", "--muted-foreground", "--splash"],
    };

    return Object.entries(groupMap).map(([groupName, keys]) => ({
      name: groupName,
      variables: variables.filter((v) => keys.includes(v.key)),
    }));
  }, [variables]);

  // Thread context for AI assistance with theme editing
  const threadContextItems = useMemo(() => {
    const rules = [
      `You are helping the user customize their workspace theme. The Theme Editor allows editing both organization-level and project-level themes.`,
      `Available theme variables and their purposes:
- Brand Colors: Primary brand color (--primary), its foreground text (--primary-foreground), and variants (--primary-light, --primary-dark) for gradients and emphasis
- Base Colors: Main background (--background) and text color (--foreground) - the foundation of the entire theme
- Interactive Elements: Secondary actions (--secondary), accent highlights (--accent), and their respective text colors
- Cards & Surfaces: Card backgrounds (--card), borders (--border), and input field borders (--input)
- Feedback Colors: Destructive/error (--destructive), success (--success), warning (--warning) states with their text colors
- Sidebar: All sidebar-related colors including background, text, accent, borders, and focus rings
- Advanced: Popovers, muted text, and splash screen colors`,
      `Colors should be in OKLCH format (preferred) like "oklch(0.5 0.2 180)" or hex format like "#ff0000". OKLCH provides better color manipulation and perception.`,
      `Use THEME_UPDATE_ORG to update organization-level theme (affects all projects). Use THEME_UPDATE_PROJECT to update project-specific theme (overrides org theme).`,
      `When suggesting theme changes, consider: contrast ratios for accessibility, color harmony, and the relationship between background/foreground pairs.`,
    ];

    return [
      ...rules.map((text) => ({
        id: crypto.randomUUID(),
        type: "rule" as const,
        text,
      })),
      {
        id: crypto.randomUUID(),
        type: "toolset" as const,
        integrationId: "theme-management",
        enabledTools: ["THEME_GET_ORG", "THEME_UPDATE_ORG", "THEME_GET_PROJECT", "THEME_UPDATE_PROJECT"],
      },
    ];
  }, []);

  useSetThreadContextEffect(threadContextItems);

  const hasChanges = useMemo(() => {
    const formValues = form.watch("themeVariables");
    const currentValues = currentTheme?.variables || {};
    return JSON.stringify(formValues) !== JSON.stringify(currentValues);
  }, [form.watch("themeVariables"), currentTheme]);

  const handleVariableChange = (key: ThemeVariable, newValue: string) => {
    const currentValues = form.getValues("themeVariables");
    const updatedValues = {
      ...currentValues,
      [key]: newValue || undefined,
    };
    form.setValue("themeVariables", updatedValues);

    // Apply optimistic update to CSS variables
    if (newValue) {
      document.documentElement.style.setProperty(key, newValue);
    } else {
      const defaultValue = DEFAULT_THEME.variables?.[key];
      if (defaultValue) {
        document.documentElement.style.setProperty(key, defaultValue);
      }
    }
  };

  async function onSubmit(data: ThemeEditorFormValues) {
    try {
      const theme: Theme = {
        variables: data.themeVariables as Record<ThemeVariable, string>,
      };

      if (isOrgMode) {
        if (!orgId) {
          toast.error("No organization selected");
          return;
        }
        await updateOrgThemeMutation.mutateAsync({ orgId, theme });
        toast.success("Organization theme updated successfully");
      } else {
        if (!locator) {
          toast.error("No project selected");
          return;
        }
        await updateProjectThemeMutation.mutateAsync({ 
          projectId: locator, 
          theme 
        });
        toast.success("Project theme updated successfully");
      }

      // Dispatch custom event for immediate UI update
      window.dispatchEvent(new CustomEvent("theme-updated"));
    } catch (error) {
      console.error("Failed to update theme:", error);
      toast.error("Failed to update theme");
    }
  }

  async function handleClearProjectTheme() {
    if (!locator) return;

    try {
      await updateProjectThemeMutation.mutateAsync({
        projectId: locator,
        theme: { variables: {} },
      });
      form.reset({ themeVariables: {} });
      setSelectedPresetId(undefined);
      toast.success("Project theme cleared");
      window.dispatchEvent(new CustomEvent("theme-updated"));
    } catch (error) {
      console.error("Failed to clear project theme:", error);
      toast.error("Failed to clear project theme");
    }
  }

  function handleSelectPreset(preset: ThemePreset) {
    setSelectedPresetId(preset.id);
    
    // Apply preset to form
    const presetVariables = preset.theme.variables || {};
    form.setValue("themeVariables", presetVariables);
    
    // Apply optimistic updates to CSS variables
    Object.entries(presetVariables).forEach(([key, value]) => {
      if (value) {
        document.documentElement.style.setProperty(key, value);
      }
    });
    
    toast.success(`Applied ${preset.name} preset`);
  }

  function handleReset() {
    form.reset({
      themeVariables: currentTheme?.variables ?? {},
    });
    setSelectedPresetId(undefined);
    toast.success("Changes reset");
  }

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header with action buttons */}
      <div className="border-b border-border px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Theme Editor</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Customize your workspace colors and branding
            </p>
          </div>
          <div className="flex items-center gap-2">
            {hasChanges && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={isUpdating}
                  className="h-9 px-4 rounded-xl"
                >
                  <Icon name="undo" className="mr-2" size={16} />
                  Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => form.handleSubmit(onSubmit)()}
                  disabled={isUpdating}
                  className="h-9 px-4 rounded-xl"
                >
                  {isUpdating ? (
                    <>
                      <div className="mr-2">
                        <Spinner />
                      </div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Icon name="save" className="mr-2" size={16} />
                      Save
                    </>
                  )}
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "org" | "project")} className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="org" className="gap-2">
                <Icon name="corporate_fare" size={18} />
                Organization Theme
              </TabsTrigger>
              <TabsTrigger value="project" className="gap-2">
                <Icon name="folder" size={18} />
                Project Theme
              </TabsTrigger>
            </TabsList>

            <TabsContent value="org" className="space-y-6">
              <Card className="border-2">
                <CardContent className="p-6">
                  <PresetSelector 
                    onSelectPreset={handleSelectPreset}
                    selectedPresetId={selectedPresetId}
                  />
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardHeader className="pb-2 pt-6">
                  <CardTitle className="text-2xl">Organization Theme</CardTitle>
                  <CardDescription className="text-base">
                    Define the default theme for your entire organization. This will be used as the fallback for all projects.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ThemeForm
                    colorGroups={colorGroups}
                    handleVariableChange={handleVariableChange}
                    onSubmit={onSubmit}
                    isUpdating={isUpdating}
                    form={form}
                    saveButtonText="Save Organization Theme"
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="project" className="space-y-6">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <PresetSelector 
                    onSelectPreset={handleSelectPreset}
                    selectedPresetId={selectedPresetId}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="project" className="space-y-6">
              <Card className="border-2">
                <CardHeader className="pb-2 pt-6">
                  <CardTitle className="text-2xl">Project Theme</CardTitle>
                  <CardDescription className="text-base">
                    Override the organization theme for this specific project. Leave empty to use the organization theme.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ThemeForm
                    colorGroups={colorGroups}
                    handleVariableChange={handleVariableChange}
                    onSubmit={onSubmit}
                    isUpdating={isUpdating}
                    form={form}
                    saveButtonText="Save Project Theme"
                    extraActions={
                      projectTheme ? (
                        <Button
                          type="button"
                          variant="outline"
                          size="lg"
                          onClick={handleClearProjectTheme}
                          disabled={isUpdating}
                        >
                          <Icon name="delete" className="mr-2" size={18} />
                          Clear Project Theme
                        </Button>
                      ) : undefined
                    }
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="border-2">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Theme Preview</CardTitle>
              <CardDescription className="text-base">
                See how your theme looks with common UI elements
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ThemePreview />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

