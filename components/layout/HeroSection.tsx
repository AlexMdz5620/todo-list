import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  data: {
    heroBadge: string;
    heroTitle: string;
    heroDescription: string;
  };
}

export function HeroSection({ data }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
            {data.heroBadge}
            {/* Now available for free */}
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            {data.heroTitle}
            {/* Organize your tasks with simplicity */}
          </h1>

          <p className="mb-10 text-lg text-muted-foreground md:text-xl text-pretty">
            {data.heroDescription}
            {/* A beautifully simple todo app designed to help you focus on what
            matters most. Stay productive, stay organized. */}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-12 px-8 text-base" asChild>
              <Link href="/auth/sign-up">
                Get started for free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-8 text-base bg-transparent"
              asChild
            >
              <Link href="/auth/sign-in">Log in to your account</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
