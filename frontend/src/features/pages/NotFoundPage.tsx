import { ArrowLeft, Home } from "lucide-react";
import { Badge, Button } from "../../components/ui/index.ts";

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <Badge tone="info">Error 404</Badge>
      <h1 className="type-hero mt-4 text-primary">Page not found</h1>
      <p className="type-body-sm mt-3 text-secondary">
        The page you are looking for does not exist or may have been moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" variant="primary">
          <Home className="size-4" aria-hidden="true" />
          Back to Home
        </Button>
        <Button href="/dashboard" variant="secondary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Go to Dashboard
        </Button>
      </div>
    </section>
  );
}
