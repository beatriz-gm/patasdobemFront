import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import api from "../../services/api";
import Header from "../../components/Header";

const initialForm = {
  name: "",
  type: "ong",
  description: "",
  city: "",
  state: "",
  phone: "",
  social_links: "",
  email: "",
  password: "",
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValue = name === "state" ? value.toUpperCase().slice(0, 2) : value;
    setForm((prev) => ({ ...prev, [name]: nextValue }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/organizations", {
        name: form.name,
        type: form.type,
        description: form.description || undefined,
        city: form.city,
        state: form.state,
        phone: form.phone,
        social_links: form.social_links || undefined,
        email: form.email,
        // a API espera o texto puro da senha neste campo; o hash acontece no backend
        password_hash: form.password,
      });

      setSuccessMessage(response.data.message);
    } catch (err) {
      setError(err.response?.data?.error || "Não foi possível concluir o cadastro. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (successMessage) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        <Header />

        <main className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 sm:p-8 text-center">
            <CheckCircle2 className="mx-auto text-sage mb-4" size={48} />
            <h1 className="font-heading text-xl font-bold text-navy mb-2">
              Cadastro enviado!
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              {successMessage} Assim que sua ONG for aprovada, você poderá entrar normalmente.
            </p>
            <Link
              to="/login"
              className="inline-block w-full rounded-full bg-sage text-white py-2.5 font-semibold hover:opacity-90 transition"
            >
              Ir para o login
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-md p-6 sm:p-8">
          <h1 className="font-heading text-2xl font-bold text-navy text-center mb-2">
            Cadastrar ONG
          </h1>
          <p className="text-sm text-gray-500 text-center mb-6">
            Seu cadastro passa por aprovação antes de ficar ativo.
          </p>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-navy mb-1">
                Nome da ONG / responsável
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-navy mb-1">
                Tipo
              </label>
              <select
                id="type"
                name="type"
                required
                value={form.type}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-sage"
              >
                <option value="ong">ONG</option>
                <option value="independente">Pessoa independente</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-navy mb-1">
                Descrição <span className="text-gray-400 font-normal">(opcional)</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={form.description}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-navy mb-1">
                  Cidade
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>

              <div>
                <label htmlFor="state" className="block text-sm font-medium text-navy mb-1">
                  UF
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  required
                  maxLength={2}
                  value={form.state}
                  onChange={handleChange}
                  className="w-full sm:w-20 rounded-lg border border-gray-300 px-4 py-2 text-navy uppercase focus:outline-none focus:ring-2 focus:ring-sage"
                  placeholder="MG"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1">
                  Telefone / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
                  placeholder="(31) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="social_links" className="block text-sm font-medium text-navy mb-1">
                  Instagram / redes <span className="text-gray-400 font-normal">(opcional)</span>
                </label>
                <input
                  id="social_links"
                  name="social_links"
                  type="text"
                  value={form.social_links}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
                  placeholder="@suaong"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-navy mb-1">
                Senha
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full flex items-center justify-center gap-2 rounded-full bg-sage text-white py-2.5 font-semibold hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="animate-spin" size={18} />}
              {loading ? "Enviando..." : "Cadastrar"}
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            Já tem cadastro?{" "}
            <Link to="/login" className="text-terracotta font-semibold hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
