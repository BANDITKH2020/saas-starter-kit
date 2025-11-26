import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">SaaS Starter Kit</h1>
      <Button>Click me</Button>
    </div>
  );
}