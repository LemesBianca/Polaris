import Reveal from "./Reveal";
export default function Metodologia() {
  return (
    <div id="metodologia" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl text-yellow-500 font-bold mb-1">
            Metodologia
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 items-stretch">

          <Reveal delay={0} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">01</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Crescimento individual
            </h3>
            <p className="text-zinc-300 text-base">
              Cada pessoa tem seu próprio ritmo, suas características e seu caminho. O trabalho respeita as individualidades, 
              valorizando o desenvolvimento gradual e as conquistas de cada praticante.
            </p>
          </div>
          </Reveal>

          <Reveal delay={150} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">02</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Confiança e resiliência
            </h3>
            <p className="text-zinc-300 text-base">
              O Taekwondo também é uma ferramenta de desenvolvimento pessoal. Por meio dos desafios e aprendizados da prática, buscamos 
              fortalecer a autoconfiança, o autocontrole e a capacidade de enfrentar dificuldades dentro e fora do tatame.
            </p>
          </div>
          </Reveal>

          <Reveal delay={300} className="min-w-0 h-full">
          <div className="h-full border-l-2 border-zinc-700 pl-4 md:pl-6 py-1 hover:border-yellow-500 transition-colors duration-300">
            <span className="block text-yellow-500 text-xs md:text-sm font-semibold mb-1 md:mb-2">03</span>
            <h3 className="font-semibold text-lg md:text-base pb-2">
              Taekwondo para a vida
            </h3>
            <p className="text-zinc-300 text-base">
              Apresentamos o Taekwondo em suas dimensões marcial e esportiva, mas acreditamos que a competição deve ser uma escolha, 
              não uma obrigação. Nosso objetivo é proporcionar uma atividade prazerosa, que promova saúde, 
              qualidade de vida e crescimento pessoal.
            </p>
          </div>
          </Reveal>

        </div>
      </main>
    </div>
  );
}
