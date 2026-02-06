// components/ServicesList.tsx
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { Service } from "@/types/sanity"; // Importamos el tipo

async function getServices(): Promise<Service[]> {
  const query = `*[_type == "service"] {
    _id,
    title,
    description,
    "imageUrl": image
  }`;
  return await client.fetch(query);
}

export default async function ServicesList() {
  const services = await getServices();

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold mb-8">Nuestros Servicios</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service._id}
            className="group overflow-hidden rounded-2xl border bg-card p-4 transition-all hover:shadow-md"
          >
            <div className="relative h-48 w-full mb-4 overflow-hidden rounded-xl">
              {service.imageUrl && (
                <Image
                  src={urlFor(service.imageUrl).width(400).height(300).url()}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              )}
            </div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="text-muted-foreground mt-2">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
