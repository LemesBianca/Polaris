import Reveal from "./Reveal";

export default function Mestra() {
  return (
    <div id="mestra" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl text-yellow-500 font-bold mb-5">
            Mestra Lilian Nunes
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          
          <div className="space-y-3 order-2">
            <Reveal delay={0}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Sua trajetória no Taekwondo começou em 2001. Conquistou a faixa preta em 2008 e, 
                em 2017, iniciou sua caminhada como professora, compartilhando os conhecimentos e 
                valores da arte marcial.
                </p>
            </div>
            </Reveal>
            <Reveal delay={150}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Em 2025, alcançou o título de Mestre 4º Dan, resultado de anos de dedicação, 
                aprendizado e compromisso com o Taekwondo.
                </p>
            </div>
            </Reveal>
            <Reveal delay={300}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                À frente do CT Polaris, já acompanhou a formação de cinco alunos que 
                conquistaram suas graduações de faixa preta ou Poom, contribuindo para a 
                continuidade e o crescimento da arte marcial.
                </p>
            </div>
            </Reveal>
            <Reveal delay={450}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Além da trajetória no Taekwondo, é Bacharel em Administração e atualmente 
                graduanda em Educação Física, buscando ampliar seus conhecimentos sobre 
                movimento, corpo e desenvolvimento humano.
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