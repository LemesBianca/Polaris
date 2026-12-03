"use client";

import BackButton from "./BackButton";
import Link from "next/link";

interface TurmaDetailProps {
  turmaName: string;
  descricao: string;
  imagemPrincipal: string;
  tecnicas: Array<{
    titulo: string;
    descricao: string;
    imagem: string;
  }>;
  textoDescritivo: string;
  videoUrl: string;
}

export default function TurmaDetail({
  turmaName,
  descricao,
  imagemPrincipal,
  tecnicas,
  textoDescritivo,
  videoUrl,
}: TurmaDetailProps) {
  return (
    <div>
      <main className="min-h-screen bg-black text-white">
        <BackButton />

        {/* Título */}
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl text-yellow-500 font-bold mb-10">
            {turmaName}
          </h1>
        </div>

        {/* Descrição + Imagem */}
        <div className="max-w-7xl mx-auto px-3 md:px-12 mb-10">
          <div className="grid grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="rounded-xl border border-zinc-700 p-6">
              <p className="text-white text-sm md:text-base text-center">
                {descricao}
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src={imagemPrincipal}
                alt={turmaName}
                className="w-full h-auto rounded-3xl object-cover max-h-96"
              />
            </div>
          </div>
        </div>

        {/* Linha de separação */}
        <div className="max-w-7xl mx-auto px-3 md:px-12 mb-10">
          <div className="border-t border-zinc-700"></div>
        </div>

        {/* Técnicas alternadas */}
        {tecnicas.map((tecnica, index) => (
          <div
            key={index}
            className="max-w-7xl mx-auto px-3 md:px-12 mb-10"
          >
            <div
              className={`grid grid-cols-2 gap-8 md:gap-12 items-center ${
                index % 2 === 1 ? "grid-cols-2" : "grid-cols-2"
              }`}
            >
              {index % 2 === 0 ? (
                <>
                  <div className="flex justify-center">
                    <img
                      src={tecnica.imagem}
                      alt={tecnica.titulo}
                      className="w-full h-auto rounded-3xl object-cover max-h-96"
                    />
                  </div>
                  <div className="rounded-xl border border-zinc-700 p-6">
                    <h3 className="text-white text-lg md:text-xl text-yellow-500 font-bold mb-3">
                      {tecnica.titulo}
                    </h3>
                    <p className="text-white text-sm md:text-base">
                      {tecnica.descricao}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-xl border border-zinc-700 p-6">
                    <h3 className="text-white text-lg md:text-xl text-yellow-500 font-bold mb-3">
                      {tecnica.titulo}
                    </h3>
                    <p className="text-white text-sm md:text-base">
                      {tecnica.descricao}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <img
                      src={tecnica.imagem}
                      alt={tecnica.titulo}
                      className="w-full h-auto rounded-3xl object-cover max-h-96"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        ))}

        {/* Linha de separação */}
        <div className="max-w-7xl mx-auto px-3 md:px-12 mb-10">
          <div className="border-t border-zinc-700"></div>
        </div>

        {/* Texto descritivo centralizado */}
        <div className="max-w-4xl mx-auto px-3 md:px-12 mb-10 text-center">
          <p className="text-white text-sm md:text-base">
            {textoDescritivo}
          </p>
        </div>

        {/* Vídeo centralizado */}
        <div className="max-w-4xl mx-auto px-3 md:px-12 mb-10 flex justify-center">
          <video
            src={videoUrl}
            controls
            muted={false}
            className="w-full h-auto rounded-3xl max-w-2xl"
          />
        </div>

        {/* Linha de separação */}
        <div className="max-w-7xl mx-auto px-3 md:px-12 mb-10">
          <div className="border-t border-zinc-700"></div>
        </div>

        {/* Botão de contato centralizado */}
        <div className="max-w-7xl mx-auto px-3 md:px-12 mb-20 flex justify-center">
          <a
            href="https://wa.me/5551992060340"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-yellow-500 bg-yellow-500 text-black rounded-full
                      hover:bg-yellow-400 transition-all duration-300
                      text-sm md:text-base font-semibold"
          >
            Entrar em Contato
          </a>
        </div>
      </main>
    </div>
  );
}
