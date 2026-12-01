
import Link from "next/link";

export default function Turmas() {
  return (
    <div>
      <main className="bg-black text-white p-2 md:p-4">
        <div className="max-w-7xl mx-auto p-2 md:p-12">
          <h1 className="flex justify-center text-2xl md:text-3xl font-bold mb-5">
            Turmas
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-5">

          {/* Kids */}
          <div className="flex flex-col bg-white text-black rounded-xl md:rounded-3xl p-2 md:p-8 min-w-0">
            <h3 className="text-center text-sm md:text-2xl font-semibold mt-2">
              Kids
            </h3>

            <p className="text-center text-zinc-500 text-[10px] md:text-base mt-3">
              Terças e quintas, das 18h30min às 19h30min
            </p>

            <Link href="/turma_kids"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-2 md:px-5 py-1 md:py-2 rounded-full
              text-[10px] md:text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>

          {/* Juvenil */}
          <div className="flex flex-col bg-white text-black rounded-xl md:rounded-3xl p-2 md:p-8 min-w-0">
            <h3 className="text-center text-sm md:text-2xl font-semibold mt-2">
              Juvenil
            </h3>

            <p className="text-center text-zinc-500 text-[10px] md:text-base mt-3">
              Segundas e quartas, das 18h30min às 19h30min
            </p>

            <Link href="/turma_juvenil"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-2 md:px-5 py-1 md:py-2 rounded-full
              text-[10px] md:text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>

          {/* Adulto */}
          <div className="flex flex-col bg-white text-black rounded-xl md:rounded-3xl p-2 md:p-8 min-w-0">
            <h3 className="text-center text-sm md:text-2xl font-semibold mt-2">
              Adulto
            </h3>

            <p className="text-center text-zinc-500 text-[10px] md:text-base mt-3">
              Segundas e quartas, das 20h45min às 21h45min
            </p>

            <p className="text-center text-zinc-500 text-[10px] md:text-base mt-3">
              Terças e quintas, das 20h45min às 21h45min
            </p>

            <Link href="/turma_adulto"
              className="text-center text-black bg-yellow-500 border border-yellow-500
              mt-auto mx-auto w-fit px-2 md:px-5 py-1 md:py-2 rounded-full
              text-[10px] md:text-base hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Saber mais
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
