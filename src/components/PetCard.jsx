export default function PetCard({ pet }) {
  
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      
      <img
        src={`http://localhost:3000${pet.images[0]}`}
        alt={pet.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold text-[#3D405B]">
          {pet.name}
        </h3>

        <p className="text-sm text-gray-500 mb-3">
          {pet.age_group} anos • {pet.city}
        </p>

        <button className="w-full bg-[#81B29A] text-white py-2 rounded-full hover:opacity-90 transition">
          Ver mais
        </button>
      </div>

    </div>
  );
}