import { Input } from "@deco/ui/components/input.tsx";
import { Icon } from "@deco/ui/components/icon.tsx";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@deco/ui/components/tooltip.tsx";

interface ColorPickerProps {
  value: string;
  defaultValue: string;
  isDefault: boolean;
  onChange: (value: string) => void;
  onReset: () => void;
}

function parseColorToHex(color: string): string {
  if (!color) return "#cccccc";
  if (color.startsWith("#")) return color;
  
  // For OKLCH colors, we'll just show a preview swatch with the computed style
  // The browser will render the OKLCH color correctly when applied to the element
  return "#cccccc";
}

export function ColorPicker({
  value,
  defaultValue,
  isDefault,
  onChange,
  onReset,
}: ColorPickerProps) {
  const displayValue = value || defaultValue;
  const hexColor = parseColorToHex(displayValue);
  const isHexColor = displayValue.startsWith("#");

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="font-mono text-xs pr-10"
          placeholder={defaultValue || "Using default theme"}
        />
        {!isDefault && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onReset}
                  className="absolute right-2 top-0 bottom-0 flex items-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon name="close" size={16} />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Reset to default</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
      <div className="flex items-center gap-2">
        {/* Color preview swatch */}
        <div
          className="flex-1 h-10 rounded border-2 border-border shadow-sm"
          style={{
            backgroundColor: displayValue,
          }}
          title={displayValue}
        />
        {/* Always show color picker - it works for all colors */}
        <input
          type="color"
          value={isHexColor ? displayValue : hexColor}
          onChange={(e) => {
            onChange(e.target.value);
          }}
          className="w-10 h-10 rounded border border-input cursor-pointer shrink-0"
        />
      </div>
    </div>
  );
}

