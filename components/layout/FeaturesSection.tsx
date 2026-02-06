import * as Icons from "lucide-react";

type IconName = keyof typeof Icons;

interface FeatureProps {
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export function FeaturesSection({ features }: FeatureProps) {
  return (
    <section className="border-t border-border bg-secondary/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Everything you need to stay productive
          </h2>
          <p className="text-muted-foreground text-pretty">
            Designed with simplicity in mind, Taskly gives you all the tools you
            need without the clutter.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const iconName = feature.icon as IconName;
            const IconComponent =
              (Icons[iconName] as React.FC<Icons.LucideProps>) ||
              Icons.HelpCircle;

            return (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <IconComponent className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
