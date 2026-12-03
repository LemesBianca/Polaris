import Gallery from "./Gallery";
import Reveal from "./Reveal";

export default function Ambiente() {
  return (
    <div id="ambiente" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl text-yellow-500 font-bold mb-5">
            Nosso ambiente
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          
          <div className="space-y-3 order-1">
            <Reveal delay={0}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                O CT Polaris busca oferecer um ambiente acolhedor, seguro e divertido, 
                onde cada aluno se sinta à vontade para aprender, experimentar e evoluir no seu próprio ritmo.
                </p>
            </div>
            </Reveal>
            <Reveal delay={150}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Contamos com equipamentos adequados para diferentes etapas do aprendizado, desde materiais 
                lúdicos para atividades recreativas até escudos, raquetes e protetores utilizados nos treinos 
                técnicos e esportivos.
                </p>
            </div>
            </Reveal>
            <Reveal delay={300}>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4
            hover:border-yellow-500 transition-colors duration-300">
                <p className="text-white text-base">
                Tudo é pensado para proporcionar experiências variadas, respeitando as 
                necessidades de cada turma e tornando o aprendizado mais completo e prazeroso.
                </p>
            </div>
            </Reveal>
          </div>

          <Reveal className="order-2 min-w-0">
            <Gallery
              images={[
                "/ambiente/demontrandotecnica2.png",
                "/ambiente/halloween.jpg",
                "/ambiente/demontrandotecnica3.png"
              ]}
            />
          </Reveal>
        </div>
      </main>
    </div>
  );
}