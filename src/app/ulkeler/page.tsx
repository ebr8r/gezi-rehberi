import Link from "next/link";
import { countries } from "@/data/destinations";

export default function UlkelerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-blue-900 mb-2">Avrupa Ülkeleri</h1>
      <p className="text-gray-600 mb-10 text-lg">
        Avrupa'nın en güzel ülkelerini keşfedin, seyahatinizi planlayın.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {countries.map((country) => (
          <Link
            key={country.slug}
            href={`/ulkeler/${country.slug}`}
            className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${country.image})` }} />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-blue-900">{country.name}</h3>
              <p className="text-sm text-gray-600 mt-2 line-clamp-2">{country.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {country.highlights.slice(0, 3).map((h) => (
                  <span key={h} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}