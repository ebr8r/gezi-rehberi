import Link from "next/link";
import { cities, countries } from "@/data/destinations";

export default function Home() {
  const featuredCities = cities.slice(0, 4);
  const featuredCountries = countries.slice(0, 4);

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Gezi Rehberi</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Türkiye'nin en güzel şehirleri ve Avrupa'nın büyüleyici ülkelerini keşfedin.
            Seyahat planlarınız için ilham alın.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-blue-900">Türkiye'den Şehirler</h2>
          <Link href="/sehirler" className="text-blue-600 hover:text-blue-800 font-medium">
            Tümünü Gör →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCities.map((city) => (
            <Link
              key={city.slug}
              href={`/sehirler/${city.slug}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${city.image})` }} />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-900">{city.name}</h3>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{city.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-blue-900">Avrupa Ülkeleri</h2>
          <Link href="/ulkeler" className="text-blue-600 hover:text-blue-800 font-medium">
            Tümünü Gör →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCountries.map((country) => (
            <Link
              key={country.slug}
              href={`/ulkeler/${country.slug}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${country.image})` }} />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-blue-900">{country.name}</h3>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{country.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}