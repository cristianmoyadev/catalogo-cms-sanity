// components/Menu.tsx
import { client } from '../lib/sanity';
import MenuGallery from './MenuGallery';

export const revalidate = 30; 

export default async function Menu() {
  const query = `*[_type == "producto"]{
    _id,
    nombre,
    descripcion,
    precio,
    "imageUrl": imagen.asset->url,
    disponible
  }`;

  const menuItems = await client.fetch(query);

  return (
    <section id="menu" className="w-full py-24 px-4 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide mb-4">
            Nuestro catálogo
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            productos de calidad, frescos y deliciosos, preparados con los mejores ingredientes.
          </p>
        </div>
        
        <MenuGallery items={menuItems} />
        
      </div>
    </section>
  );
}