import { Button } from "@deco/ui/components/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@deco/ui/components/card.tsx";
import { Input } from "@deco/ui/components/input.tsx";
import { Badge } from "@deco/ui/components/badge.tsx";
import { Alert, AlertDescription, AlertTitle } from "@deco/ui/components/alert.tsx";
import { Icon } from "@deco/ui/components/icon.tsx";

export function ThemePreview() {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Buttons</h4>
        <div className="flex gap-2 flex-wrap">
          <Button size="sm">Primary</Button>
          <Button size="sm" variant="secondary">Secondary</Button>
          <Button size="sm" variant="destructive">Destructive</Button>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Badges</h4>
        <div className="flex gap-2 flex-wrap">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Card</h4>
        <Card className="pt-4">
          <CardHeader className="">
            <CardTitle className="text-sm">Card Title</CardTitle>
            <CardDescription className="text-xs">Card description</CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-2">
            <p className="text-xs">Card content text</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Alerts</h4>
        <div className="space-y-2">
          <Alert className="p-4">
            <Icon name="info" className="h-3 w-3" />
            <AlertTitle className="text-xs">Info</AlertTitle>
            <AlertDescription className="text-xs">Informational alert</AlertDescription>
          </Alert>
          
          <Alert variant="destructive" className="p-4">
            <Icon name="error" className="h-3 w-3" />
            <AlertTitle className="text-xs">Error</AlertTitle>
            <AlertDescription className="text-xs">Destructive alert</AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}

