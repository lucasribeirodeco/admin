import { Button } from "@deco/ui/components/button.tsx";
import { THEME_PRESETS, type ThemePreset } from "./theme-presets.ts";
import { cn } from "@deco/ui/lib/utils.ts";

interface PresetSelectorProps {
  onSelectPreset: (preset: ThemePreset) => void;
  selectedPresetId?: string;
}

export function PresetSelector({ onSelectPreset, selectedPresetId }: PresetSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Theme Presets</h3>
          <p className="text-sm text-muted-foreground">
            Apply theme presets with a single click. See how each option enhances the look.
          </p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {THEME_PRESETS.map((preset) => (
          <Button
            key={preset.id}
            variant="outline"
            size="sm"
            onClick={() => onSelectPreset(preset)}
            className={cn(
              "gap-2 transition-all",
              selectedPresetId === preset.id && "border-primary border-2 bg-primary/5"
            )}
          >
            <div className="flex gap-1">
              {preset.colors.map((color, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full border border-border/50"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <span>{preset.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

