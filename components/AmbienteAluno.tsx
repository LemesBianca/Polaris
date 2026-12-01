
"use client";

import { useState } from "react";
import Link from "next/link";
import { faixas } from "@/data/faixas";
import { alongamentos } from "@/data/alongamentos";
import BackButton from "@/components/BackButton";

export default function AmbienteAluno() {
  const [tecnicasAbertas, setTecnicasAbertas] = useState(false);
  const [alongamentosAbertos, setAlongamentosAbertos] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">
      <BackButton />
      <div className="max-w-5xl mx-auto">

        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Ambiente do Aluno
        </h1>

        <div className="space-y-6">

          {/* TÉCNICAS POR FAIXA */}
          <section className="border border-zinc-600 rounded-3xl p-4 md:p-8">

            <div className="flex justify-center">
              <button
                onClick={() => setTecnicasAbertas(!tecnicasAbertas)}
                className="w-full md:max-w-md bg-white text-black rounded-2xl p-4
                text-lg md:text-2xl font-semibold flex justify-between items-center"
              >
                Técnicas por faixa
                <span>{tecnicasAbertas ? "⌃" : "⌄"}</span>
              </button>
            </div>

            {tecnicasAbertas && (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">

                {faixas.map((faixa) => (
                  <Link
                    key={faixa.slug}
                    href={`/tecnicas/${faixa.slug}`}
                    className="relative group cursor-pointer"
                  >
                    <div className="w-full aspect-[3/1] rounded-lg
                    overflow-hidden flex items-center justify-center relative">

                      {faixa.imagem ? (
                        <img
                          src={faixa.imagem}
                          alt={faixa.nome}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-white flex items-center justify-center text-black text-xs">
                          Imagem
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-center text-xs md:text-sm font-medium text-white px-2">
                          {faixa.nome}
                        </span>
                      </div>

                    </div>

                  </Link>
                ))}

              </div>
            )}

          </section>

          {/* ALONGAMENTOS */}
          <section className="border border-zinc-600 rounded-3xl p-4 md:p-8">

            <div className="flex justify-center">
              <button
                onClick={() => setAlongamentosAbertos(!alongamentosAbertos)}
                className="w-full md:max-w-md bg-white text-black rounded-2xl p-4
                text-lg md:text-2xl font-semibold flex justify-between items-center"
              >
                Alongamentos
                <span>{alongamentosAbertos ? "⌃" : "⌄"}</span>
              </button>
            </div>

            {alongamentosAbertos && (
              <div className="mt-5 grid grid-cols-2 gap-3">

                {alongamentos.map((regiao) => (
                  <Link
                    key={regiao.slug}
                    href={`/alongamentos/${regiao.slug}`}
                    className="relative cursor-pointer"
                  >

                    <div className="w-full aspect-square rounded-lg
                    overflow-hidden flex items-center justify-center relative">

                      {regiao.imagem ? (
                        <img
                          src={regiao.imagem}
                          alt={regiao.nome}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-white flex items-center justify-center text-black text-xs">
                          Imagem
                        </div>
                      )}
                      
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-center text-xs md:text-base font-medium text-white px-2">
                          {regiao.nome}
                        </span>
                      </div>

                    </div>

                  </Link>
                ))}

              </div>
            )}

          </section>

        </div>

        <div className="flex justify-center mt-8">
          <Link
            href="/"
            className="border border-zinc-600 rounded-full px-6 py-2
            hover:bg-white hover:text-black transition-all"
          >
            Voltar ao início
          </Link>
        </div>

      </div>
    </main>
  );
}
