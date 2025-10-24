import { Button } from "@deco/ui/components/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@deco/ui/components/card.tsx";
import { Input } from "@deco/ui/components/input.tsx";
import { Badge } from "@deco/ui/components/badge.tsx";
import { Alert, AlertDescription, AlertTitle } from "@deco/ui/components/alert.tsx";
import { Icon } from "@deco/ui/components/icon.tsx";

export function ThemePreview() {
  return (
    <div className="space-y-10 py-4">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Buttons</h4>
          <div className="flex gap-2 flex-wrap">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="secondary">Secondary</Button>
            <Button size="sm" variant="outline">Outline</Button>
            <Button size="sm" variant="destructive">Destructive</Button>
            <Button size="sm" variant="ghost">Ghost</Button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Badges</h4>
          <div className="flex gap-2 flex-wrap items-center">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Cards</h4>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Card Title</CardTitle>
            <CardDescription>This is a card description to show text colors</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Card content with regular text color</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Form Elements</h4>
          <div className="space-y-2">
            <Input placeholder="Input field" />
            <Input placeholder="Disabled input" disabled />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Typography</h4>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold">Heading 1</h1>
            <h2 className="text-xl font-bold">Heading 2</h2>
            <h3 className="text-lg font-semibold">Heading 3</h3>
            <p className="text-sm">Regular paragraph text</p>
            <p className="text-xs text-muted-foreground">Muted text</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Alerts</h4>
        <div className="space-y-3">
          <Alert>
            <Icon name="info" className="h-4 w-4" />
            <AlertTitle>Info</AlertTitle>
            <AlertDescription>This is an informational alert</AlertDescription>
          </Alert>
          
          <Alert variant="destructive">
            <Icon name="error" className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>This is a destructive alert</AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}

