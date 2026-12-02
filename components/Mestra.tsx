import Reveal from "./Reveal";

export default function Mestra() {
  return (
    <div id="mestra" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl font-bold mb-5">
            Mestra
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          
          <div className="space-y-3 order-2">
            <Reveal delay={0}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Informações sobre a mestra.
                </p>
            </div>
            </Reveal>
            <Reveal delay={150}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Informações sobre a mestra.
                </p>
            </div>
            </Reveal>
            <Reveal delay={300}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Informações sobre a mestra.
                </p>
            </div>
            </Reveal>
          </div>

          <Reveal className="min-w-0">
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <img
              src="/ambiente/lilian1.png"
              alt="Mestra Lilian"
              className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          </Reveal>
        </div>
      </main>
    </div>
  );
}