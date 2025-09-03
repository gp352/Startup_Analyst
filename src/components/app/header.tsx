import { Lightbulb } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center">
          <Lightbulb className="h-6 w-6 text-primary" />
          <h1 className="ml-2 text-2xl font-bold font-headline text-foreground">
            InsightMine
          </h1>
        </div>
      </div>
    </header>
  );
}
