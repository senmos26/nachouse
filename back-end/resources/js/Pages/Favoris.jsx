import Cardshop from '@/Components/Cardshop';
import { InertiaLink } from '@inertiajs/inertia-react';
import React from 'react';

export default function Favoris({biens,}) {
  const biensFavoris = [
    { titre: "Belle Maison", description: "Une belle maison avec vue sur la mer.", image: "/image.jpg" },
    { titre: "Appartement Moderne", description: "Appartement récemment rénové en plein centre-ville.", image: "/image.jpg" },
    { titre: "Chalet Cosy", description: "Un chalet confortable près des pistes de ski.", image: "/image.jpg" },
    { titre: "Villa de Luxe", description: "Villa luxueuse avec piscine et jardin privé.", image: "/image.jpg" },
    { titre: "Studio Urbain", description: "Studio parfait pour célibataires en centre-ville.", image: "/image.jpg" },
    { titre: "Maison de Campagne", description: "Grande maison avec beaucoup de terrain et tranquillité.", image: "/image.jpg" }
  ];

  return (
    <div className="container mx-auto mt-20">
      <h1 className="text-3xl font-bold mb-8 text-center">Mes Biens Favoris</h1>
      <div className="properties grid grid-cols-3 gap-4">
            {biens ? (
                biens.map((bien) => (
                    <InertiaLink key={bien.id} href={route('biens.show',bien.id)}>
                        <Cardshop bien={bien} />
                    </InertiaLink>
                ))
            ) : (
                <p>Chargement des biens...</p>
            )}
        </div>
    </div>
  );
}
