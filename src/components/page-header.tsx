import { HeartPulse } from 'lucide-react';

export default function PageHeader() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg text-primary-foreground">
            <HeartPulse className="h-6 w-6 text-primary-foreground"/>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">
            PneumoAssist
          </h1>
        </div>
      </div>
    </header>
  );
}
