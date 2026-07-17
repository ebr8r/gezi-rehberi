import Link from "next/link";
import { countries } from "@/data/destinations";
import { notFound } from "next/navigation";

export default async function UlkeDetay({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = countries.find((c) => c.slug === slug);

  if (!country) notFound();

  return (
    <div>
      <div className="h-80 bg-cover bg-center relative" style={{ backgroundImage: `url(${country.image})` }}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold">{country.name}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-lg text-gray-700 leading-relaxed mb-8">{country.description}</p>

        <h2 className="text-2xl font-bold text-blue-900 mb-4">Öne Çıkan Yerler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {country.highlights.map((h) => (
            <div key={h} className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600">
              <p className="font-medium text-gray-800">{h}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}