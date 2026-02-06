import { FeaturesSection } from "@/components/layout/FeaturesSection";
import { HeroSection } from "@/components/layout/HeroSection";
// import ServicesList from "@/components/sanity/ServicesList";
import { client } from "@/sanity/lib/client";
// import { Suspense } from "react";
// import ServicesList from "@/components/sanity/ServicesList";
// import { Suspense } from "react";

async function getLandingData() {
  const query = `*[_type == "landing"][0]{
    heroBadge,
    heroTitle,
    heroDescription,
    features
  }`;
  return await client.fetch(query);
}

export default async function Home() {
  const data = await getLandingData();

  if (!data) return <div>Cargando contenido desde Sanity...</div>;

  return (
    <>
      {/* <h1 className="text-4xl font-extrabold py-10">Bienvenido a mi App</h1>

      <Suspense fallback={<p>Cargando servicios...</p>}>
        <ServicesList />
      </Suspense> */}
      <HeroSection data={data} />
      <FeaturesSection features={data.features} />
    </>
  );
}
