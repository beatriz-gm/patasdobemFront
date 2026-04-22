export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F1DE]">
      
      <header className="flex items-center justify-between px-6 py-4 bg-[#E07A5F] shadow-sm">
        <h1 className="text-lg font-semibold tracking-wide text-white">Patas do Bem 🐾</h1>
        <nav className="hidden md:flex gap-6">
          <a href="#" className="hover:opacity-80">Início</a>
          <a href="#" className="hover:opacity-80">Adotar</a>
          <a href="#" className="hover:opacity-80">Sobre</a>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center text-center px-6 py-16">
        <h2 className="text-2xl md:text-4xl font-bold text-[#3D405B] mb-4">
          Um lar muda tudo 🐾
        </h2>

        <p className="text-[#3D405B] mb-6 max-w-md">
          Encontre um amigo para a vida toda e transforme o mundo de um animal resgatado.
        </p>

        <button className="bg-[#81B29A] text-white px-6 py-3 rounded-full shadow-md hover:opacity-90 transition">
          Ver pets disponíveis
        </button>
      </section>

    </div>
  );
}