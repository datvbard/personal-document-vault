import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-24">
      <h1 className="text-4xl font-bold">Personal Document Vault</h1>
      <p className="text-lg text-muted-foreground">
        UI Implementation in Progress
      </p>
      <Button>Get Started</Button>
    </main>
  );
}
