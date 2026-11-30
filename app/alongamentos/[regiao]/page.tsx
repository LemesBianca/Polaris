import Link from "next/link";
import { notFound } from "next/navigation";
import { alongamentos } from "@/data/alongamentos";
import Gallery from "@/components/Gallery";

export const instant = false;

type Props = {
  params: Promise<{
    regiao: string;
  }>;
};

export default async function PaginaAlongamento({ params }: Props) {
  const { regiao: slug } = await params;

  const regiao = alongamentos.find(
    (item) => item.slug === slug
  );

  if (!regiao) {
    notFound();
  }

  const imagens_exemplo = [
    "/ambiente/halloween.jpg",
    "/ambiente/Porta.jpeg",
    "/ambiente/Quebramento.jpeg"
  ];

  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          {regiao.nome}
        </h1>

        {/* IMAGEM E DESCRIÇÃO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">

          <div className="min-w-0">

            {regiao.imagem ? (
              <img
                src={regiao.imagem}
                alt={regiao.nome}
                className="w-full aspect-square object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full aspect-square bg-white rounded-2xl
              flex items-center justify-center text-black text-sm">
                Adicione a imagem
              </div>
            )}

          </div>

          <div className="min-w-0">
            <p className="text-xs sm:text-sm md:text-base">
              {regiao.descricao}
            </p>
          </div>

        </div>

        {/* INFORMAÇÕES */}
        <div className="space-y-4 mt-8">

          {regiao.conteudos.map((conteudo, index) => (
            <div
              key={index}
              className="border border-zinc-600 rounded-2xl p-4"
            >
              <p className="text-xs md:text-base">
                {conteudo}
              </p>
            </div>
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
        {regiao.videos.length > 0 && (
          <section className="mt-8">

            <h2 className="text-xl font-semibold text-center mb-5">
              Vídeos demonstrativos
            </h2>

            <Gallery images={regiao.videos} />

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
