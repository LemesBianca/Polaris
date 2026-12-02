import Reveal from "./Reveal";
export default function Metodologia() {
  return (
    <div id="metodologia" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl font-bold mb-1">
            Metodologia
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-stretch">

          <Reveal delay={0} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">01</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Título da Metodologia
            </h3>
            <p className="text-zinc-300 text-base">
              Informações sobre a metodologia. Informações sobre a metodologia.
              Informações sobre a metodologia. Informações sobre a metodologia.
            </p>
          </div>
          </Reveal>

          <Reveal delay={150} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">02</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Título da Metodologia
            </h3>
            <p className="text-zinc-300 text-base">
              Informações sobre a metodologia. Informações sobre a metodologia.
              Informações sobre a metodologia. Informações sobre a metodologia.
            </p>
          </div>
          </Reveal>

          <Reveal delay={300} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">03</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Título da Metodologia
            </h3>
            <p className="text-zinc-300 text-base">
              Informações sobre a metodologia. Informações sobre a metodologia.
              Informações sobre a metodologia. Informações sobre a metodologia.
            </p>
          </div>
          </Reveal>

        </div>
      </main>
    </div>
  );
}
