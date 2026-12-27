import { ArrowLeft, FolderGit2, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "404 — Route Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex flex-1 items-center justify-center bg-canvas px-6 py-24 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dev-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-accent-glow"
      />

      <div className="relative w-full max-w-xl">
        <Card
          variant="terminal"
          title="lawrence@dev:~"
          headerRight={
            <Terminal
              className="ml-auto h-3.5 w-3.5 text-fg-muted"
              aria-hidden="true"
            />
          }
        >
          <div className="space-y-6 p-6 sm:p-8">
            <div className="space-y-2 font-mono text-xs sm:text-sm">
              <p className="text-fg-muted">
                <span className="text-accent-cyan">~</span>{" "}
                <span className="text-status-ok">$</span> curl -I /requested-route
              </p>
              <p className="text-status-err">HTTP/1.1 404 Not Found</p>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                Route not found
              </h1>
              <p className="text-sm leading-relaxed text-fg-secondary">
                The page or case study you requested doesn&apos;t exist or may
                have been moved.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/" variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Button>
              <Button href="/#projects" variant="secondary" size="md">
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                Browse Projects
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </main>
  );
}
