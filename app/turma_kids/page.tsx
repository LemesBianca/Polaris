
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaKids() {
  const tecnicas = [
    {
      titulo: "Aprendizado do Taekwondo",
      descricao: "As crianças aprendem todo o currículo técnico das graduações, desenvolvendo gradualmente as habilidades necessárias para cada faixa.",
      imagem: "/ambiente/circulo.png",
    },
    {
      titulo: "Coordenação e motricidade",
      descricao: "Por meio de brincadeiras, circuitos e atividades lúdicas, trabalhamos equilíbrio, agilidade, lateralidade e coordenação motora.",
      imagem: "/ambiente/kids.png",
    },
    {
      titulo: "Disciplina e respeito",
      descricao: "Aprendem a respeitar colegas, professores, regras e os momentos de cada atividade, desenvolvendo responsabilidade e convivência.",
      imagem: "/ambiente/quebramentole.png",
    },
    {
      titulo: "Confiança e autonomia",
      descricao: "Cada conquista é valorizada, incentivando as crianças a experimentarem, superarem desafios e acreditarem em suas próprias capacidades.",
      imagem: "/ambiente/circulo.png",
    },
    {
      titulo: "Diversão e socialização",
      descricao: "O treino também é um espaço para brincar, fazer amizades e aprender em grupo, tornando o Taekwondo uma experiência prazerosa.",
      imagem: "/ambiente/kids.png",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
    <TurmaDetail
      turmaName="Turma Kids"
      descricao="Informações sobre a Turma Kids...Informações sobre a Turma Kids...
      Informações sobre a Turma Kids...Informações sobre a Turma Kids..."
      imagemPrincipal="/ambiente/criancassentadas.png"
      tecnicas={tecnicas}
      textoDescritivo="Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma
      Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma "
      videoUrl="/videos/exemplo1.mp4"
    />
    </main>
  );
}