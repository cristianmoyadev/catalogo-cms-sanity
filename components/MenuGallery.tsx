// components/MenuGallery.tsx
'use client'; 

interface Producto {
  _id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  imageUrl: string;
  disponible: boolean | null;
}

export default function MenuGallery({ items }: { items: Producto[] }) {

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {items.map((item) => {
          const estaAgotado = item.disponible === false;

          return (
            <div 
              key={item._id} 
              className={`bg-black border border-gray-900 rounded-xl overflow-hidden transition-colors ${estaAgotado ? 'opacity-60' : 'hover:border-gray-700'}`}
            >
              <div className="relative w-full aspect-squiare">
                <img 
                  src={item.imageUrl} 
                  alt={item.nombre}
                  className={`w-full h-full object-cover ${estaAgotado ? 'grayscale' : ''}`}
                />
                {estaAgotado && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <span className="bg-gray-600 text-white font-bold px-4 py-2 rounded-lg tracking-wider">
                      AGOTADO
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white capitalize">{item.nombre}</h3>
                  <span className="text-white font-semibold">
                    ${item.precio.toLocaleString('es-CL')}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {item.descripcion}
                </p>
                
                {estaAgotado ? (
                  <button disabled className="w-full text-center bg-zinc-800 text-gray-500 py-2 rounded-lg text-sm font-semibold cursor-not-allowed">
                    no disponible temporalmente
                  </button>
                ) : (
                  <a 
                    href={`https://wa.me/56912345678?text=Hola,%20me%20gustar%C3%ADa%20comprar:%20${encodeURIComponent(item.nombre)}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center bg-zinc-900 text-white py-2 rounded-lg text-sm font-semibold hover:bg-zinc-800 transition-colors"
                  >
                    Encargar este producto
                  </a>
                )}
              </div>
            </div>
          );
        })}
        
        {items.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            Pronto agregaremos opciones a nuestro catálogo.
          </div>
        )}
      </div>
    </div>
  );
}