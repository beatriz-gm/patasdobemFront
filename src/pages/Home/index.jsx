import { useEffect, useState } from "react";
import api from "../../services/api";
import PetCard from "../../components/PetCard";
import Header from "../../components/Header";

export default function Home() {

  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPets() {
      try {
        const response = await api.get("/pets");

        setPets(response.data.data);
      } catch (error) {
        console.error("Erro ao buscar pets:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPets();
  }, []);

  return (
    <div className="min-h-screen bg-cream">

      <Header />

      <section className="flex flex-col items-center justify-center text-center px-6 py-16">
        <h2 className="font-heading text-2xl md:text-4xl font-bold text-navy mb-4">
          Um lar muda tudo 🐾
        </h2>

        <p className="text-navy mb-6 max-w-md">
          Encontre um amigo para a vida toda e transforme o mundo de um animal resgatado.
        </p>

        {/* <button className="bg-sage text-white px-6 py-3 rounded-full shadow-md hover:opacity-90 transition">
          Ver pets disponíveis
        </button> */}
      </section>

      <section className="px-6 pb-10">
        <h2 className="font-heading text-xl font-semibold text-navy mb-4">
          Pets disponíveis 🐾
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {loading ? (
            <p>Carregando...</p>
          ) : (
            pets.map((pet) => {
              return <PetCard key={pet.id} pet={pet} />;
            })
          )}
        </div>
      </section>

    </div>
  );
}