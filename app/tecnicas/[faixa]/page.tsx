import Link from "next/link";
import { notFound } from "next/navigation";
import { faixas } from "@/data/faixas";
import Gallery from "@/components/Gallery";

export const instant = false;

type Props = {
  params: Promise<{
    faixa: string;
  }>;
};

export default async function PaginaFaixa({ params }: Props) {
  const { faixa: slug } = await params;

  const faixa = faixas.find((item) => item.slug === slug);

  if (!faixa) {
    notFound();
  }

  const imagens_exemplo = [
    "/ambiente/halloween.jpg",
    "/ambiente/porta.jpeg",
    "/ambiente/quebramento.jpeg"
  ];

  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          {faixa.nome}
        </h1>

        {/* IMAGEM E DESCRIÇÃO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">

          <div className="min-w-0">

            {faixa.imagem ? (
              <img
                src={faixa.imagem}
                alt={faixa.nome}
                className="w-full aspect-square object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full aspect-square bg-white rounded-2xl
              flex items-center justify-center text-black text-sm">
                Adicione a imagem da faixa
              </div>
            )}

          </div>

          <div className="min-w-0">
            <p className="text-xs sm:text-sm md:text-base">
              {faixa.descricao}
            </p>
          </div>

        </div>

        {/* CONTEÚDOS */}
        <div className="space-y-4 mt-8">

          {faixa.conteudos.map((conteudo, index) => (
            <section
              key={index}
              className="border border-zinc-600 rounded-2xl p-4"
            >
              <h2 className="font-semibold text-sm md:text-lg mb-2">
                {conteudo.titulo}
              </h2>

              <p className="text-xs md:text-base text-zinc-300">
                {conteudo.descricao}
              </p>
            </section>
          ))}

        </div>

        {/* IMAGENS DE EXEMPLO DO AMBIENTE */}
        <section className="mt-8">

          <h2 className="text-xl font-semibold text-center mb-5">
            Galeria de Imagens
          </h2>

          <Gallery images={imagens_exemplo} />

        </section>

        {/* VÍDEOS */}
        {faixa.videos.length > 0 && (
          <section className="mt-8">

            <h2 className="text-xl font-semibold text-center mb-5">
              Vídeos
            </h2>

            <Gallery images={faixa.videos} />

          </section>
        )}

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
