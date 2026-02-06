import { client } from "@/sanity/lib/client";
import { Pricing } from "@/types/sanity";
import { Check } from "lucide-react";
import PricingCardAction from "@/components/pricing/PricingCardAction"; // El nuevo componente
import PricingRedirectHandler from "@/components/pricing/PricingRedirectHandler"; // El manejador de redirección

// Tu función original
async function getPlans() {
  const query = `*[_type == "plan"] | order(price asc) {
    _id,
    name,
    price,
    description,
    features,
    isPopular,
    buttonText
  }`;
  return await client.fetch(query);
}

export default async function page() {
  const plans = await getPlans();

  return (
    <div className="bg-background py-24 sm:py-32">
      {/* Insertamos el manejador invisible aquí */}
      <PricingRedirectHandler />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">
            Pricing
          </h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Choose the plan that fits your needs
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan: Pricing) => (
            <div
              key={plan._id}
              className={`relative flex flex-col justify-between rounded-3xl p-8 ring-1 transition-all hover:shadow-lg ${
                plan.isPopular
                  ? "bg-card ring-primary shadow-md scale-105 z-10"
                  : "bg-background ring-border"
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-lg font-semibold leading-8 text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>
                <p className="mt-6 flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-foreground">
                    {plan.price}
                  </span>
                </p>
                <ul className="mt-8 space-y-3 text-sm leading-6 text-muted-foreground">
                  {plan.features?.map((feature: string) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check
                        className="h-6 w-5 flex-none text-primary"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* AQUÍ ESTÁ EL CAMBIO PRINCIPAL */}
              {/* Reemplazamos el Button y Link por nuestro componente inteligente */}
              <PricingCardAction
                planName={plan.name}
                buttonText={plan.buttonText}
                isPopular={plan.isPopular ?? false}
                price={plan.price}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
