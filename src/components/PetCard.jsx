import { Link } from "react-router-dom";
import { PawPrint } from "lucide-react";

export default function PetCard({ pet }) {

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">

      {pet.images?.[0] ? (
        <img
          src={`http://localhost:3000${pet.images[0]}`}
          alt={pet.name}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-cream flex items-center justify-center">
          <PawPrint className="text-terracotta/40" size={40} />
        </div>
      )}

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-semibold text-navy">
          {pet.name}
        </h3>

        <p className="text-sm text-gray-500 mb-3">
          {pet.age_group} • {pet.city}
        </p>

        <Link
          to={`/pets/${pet.id}`}
          className="mt-auto w-full bg-sage text-white py-2 rounded-full text-center hover:opacity-90 transition"
        >
          Ver mais
        </Link>
      </div>

    </div>
  );
}
