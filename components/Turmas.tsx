
import Link from "next/link";
import Reveal from "./Reveal";

export default function Turmas() {
  return (
    <div id="turmas" className="scroll-mt-20">
      <main className="bg-black text-white p-2 md:p-4">
        <div className="max-w-7xl mx-auto p-2 md:p-12">
          <h1 className="flex justify-center text-2xl text-yellow-500 md:text-3xl font-bold mb-5">
            Turmas
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 px-2 md:px-0">

          {/* Kids */}
          <Reveal delay={0} className="min-w-0 h-full">
          <div className="group flex flex-col h-full bg-white text-black rounded-2xl md:rounded-3xl p-6 md:p-8 min-w-0
            shadow-md hover:shadow-xl hover:shadow-yellow-500/20 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-center text-xl md:text-2xl font-semibold mt-2">
              Kids
            </h3>
            <span className="mx-auto mt-2 h-0.5 w-10 bg-yellow-500 rounded-full transition-all duration-300 group-hover:w-16" />

            <p className="text-center text-zinc-500 text-base mt-3 mb-6">
              Terças e quintas, das 18h30min às 19h30min
            </p>

            <Link href="/turma_kids"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-5 py-2 rounded-full
              text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>
          </Reveal>

          {/* Juvenil */}
          <Reveal delay={150} className="min-w-0 h-full">
          <div className="group flex flex-col h-full bg-white text-black rounded-2xl md:rounded-3xl p-6 md:p-8 min-w-0
            shadow-md hover:shadow-xl hover:shadow-yellow-500/20 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-center text-xl md:text-2xl font-semibold mt-2">
              Juvenil
            </h3>
            <span className="mx-auto mt-2 h-0.5 w-10 bg-yellow-500 rounded-full transition-all duration-300 group-hover:w-16" />

            <p className="text-center text-zinc-500 text-base mt-3 mb-6">
              Segundas e quartas, das 18h30min às 19h30min
            </p>

            <Link href="/turma_juvenil"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-5 py-2 rounded-full
              text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>
          </Reveal>

          {/* Adulto */}
          <Reveal delay={300} className="min-w-0 h-full">
          <div className="group flex flex-col h-full bg-white text-black rounded-2xl md:rounded-3xl p-6 md:p-8 min-w-0
            shadow-md hover:shadow-xl hover:shadow-yellow-500/20 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-center text-xl md:text-2xl font-semibold mt-2">
              Adulto
            </h3>
            <span className="mx-auto mt-2 h-0.5 w-10 bg-yellow-500 rounded-full transition-all duration-300 group-hover:w-16" />

            <p className="text-center text-zinc-500 text-base mt-3">
              Segundas e quartas, das 20h45min às 21h45min
            </p>

            <p className="text-center text-zinc-500 text-base mt-3 mb-6">
              Terças e quintas, das 20h45min às 21h45min
            </p>

            <Link href="/turma_adulto"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-5 py-2 rounded-full
              text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>
          </Reveal>

        </div>
      </main>
    </div>
  );
}
