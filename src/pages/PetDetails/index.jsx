import Header from "../../components/Header";

export default function PetDetails() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />

      <div className="px-6 py-16 text-center">
        <h1 className="font-heading text-2xl font-bold text-navy">
          Detalhes do Pet
        </h1>
      </div>
    </div>
  );
}
