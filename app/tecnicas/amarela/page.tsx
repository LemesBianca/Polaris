import Link from "next/link";
import Gallery from "@/components/Gallery";
import BackButton from "@/components/BackButton";

export default function PaginaFaixaAmarela() {
  const tecnicas = [
    {
      titulo: "Técnica 1",
      descricao: "Informações Informações Informações Informações Informações Informações ",
      videos: ["/videos/exemplo1.mp4", "/videos/exemplo2.mp4", "/videos/exemplo3.mp4"]
    },
    {
      titulo: "Técnica 2",
      descricao: "Informações Informações...",
      videos: ["/videos/exemplo1.mp4", "/videos/exemplo2.mp4", "/videos/exemplo3.mp4"]
    },
    {
      titulo: "Técnica 3",
      descricao: "Informações Informações...",
      videos: ["/videos/exemplo1.mp4", "/videos/exemplo2.mp4", "/videos/exemplo3.mp4"]
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">
      <BackButton />
      <div className="max-w-5xl mx-auto">

        {/* TÍTULO */}
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Faixa Amarela
        </h1>

        {/* IMAGEM E DESCRIÇÃO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center mb-8">
          <div className="min-w-0">
            <img
              src="/faixas/amarela.png"
              alt="Faixa Amarela"
              className="w-full aspect-square object-cover rounded-2xl"
            />
          </div>

          <div className="min-w-0">
            <p className="text-xs sm:text-sm md:text-base">
              Informações Informações...
            </p>
          </div>
        </div>

        {/* TÉCNICAS */}
        <div className="space-y-8">
          {tecnicas.map((tecnica, index) => (
            <div key={index}>
              {/* Quadro Descritivo */}
              <section className="border border-zinc-600 rounded-2xl p-4 mb-4">
                <h2 className="font-semibold text-sm md:text-lg mb-2">
                  {tecnica.titulo}
                </h2>
                <p className="text-xs md:text-base text-zinc-300">
                  {tecnica.descricao}
                </p>
              </section>

              {/* Carrossel de Vídeos */}
              <div className="mb-6">
                <Gallery images={tecnica.videos} />
              </div>
            </div>
          ))}
        </div>

        {/* BOTÃO VOLTAR */}
        <div className="flex justify-center mt-10">
          <Link
            href="/ambiente_aluno"
            className="border border-zinc-600 rounded-full px-6 py-2
            hover:bg-white hover:text-black transition-all"
          >
            Voltar ao Ambiente do Aluno
          </Link>
        </div>

      </div>
    </main>
  );
}
