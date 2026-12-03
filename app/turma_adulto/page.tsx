
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaAdulto() {
  const tecnicas = [
    {
      titulo: "Descoberta do próprio potencial",
      descricao: "Para quem começa no Taekwondo depois de adulto, o primeiro passo é conhecer o próprio corpo, reconhecer suas habilidades e descobrir capacidades que muitas vezes nem imaginava possuir.",
      imagem: "/ambiente/mateusjoice.png",
    },
    {
      titulo: "Evolução no próprio ritmo",
      descricao: "Cada pessoa tem uma história, uma condição física e um tempo de aprendizado. Respeitamos as individualidades, sem comparações ou cobranças desnecessárias.",
      imagem: "/ambiente/demontrandotecnica.png",
    },
    {
      titulo: "Condicionamento e qualidade de vida",
      descricao: "Os treinos desenvolvem força, mobilidade, equilíbrio, coordenação e resistência, contribuindo para uma vida mais ativa e saudável.",
      imagem: "/ambiente/ganhandocertificado.png",
    },
    {
      titulo: "Desafios e crescimento pessoal",
      descricao: "A prática estimula a confiança, a paciência e a superação, mostrando que sempre existe espaço para aprender algo novo, independentemente da idade.",
      imagem: "/ambiente/mateusjoice.png",
    },
    {
      titulo: "Convivência e prazer em treinar",
      descricao: "Buscamos um ambiente leve e acolhedor, onde seja possível fazer amizades, compartilhar experiências e encontrar no treino um momento de descontração em meio à rotina.",
      imagem: "/ambiente/demontrandotecnica.png",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
    <TurmaDetail
      turmaName="Turma Adulto"
      descricao="Informações sobre a Turma Adulto..."
      imagemPrincipal="/ambiente/circulotkd.png"
      tecnicas={tecnicas}
      textoDescritivo="Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma
      Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma "
      videoUrl="/videos/exemplo3.mp4"
    />
    </main>
  );
}