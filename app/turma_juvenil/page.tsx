
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaJuvenil() {
  const tecnicas = [
    {
      titulo: "Desenvolvimento físico e técnico",
      descricao: "Treinos com desafios progressivos para desenvolver força, resistência, velocidade, agilidade e aprimorar as técnicas do Taekwondo.",
      imagem: "/ambiente/sentido.png",
    },
    {
      titulo: "Superação de desafios",
      descricao: "Atividades que estimulam os alunos a sair da zona de conforto, testar suas habilidades e reconhecer seu próprio potencial.",
      imagem: "/ambiente/demontrandotecnica3.png",
    },
    {
      titulo: "Paciência e respeito ao processo",
      descricao: "Trabalhamos a compreensão de que cada conquista exige tempo, dedicação e aprendizado, respeitando o ritmo individual de evolução.",
      imagem: "/ambiente/carolchute.png",
    },
    {
      titulo: "Confiança e autocontrole",
      descricao: "Estimulamos a autoconfiança, o controle emocional e a capacidade de lidar com erros, frustrações e novas experiências.",
      imagem: "/ambiente/sentido.png",
    },
    {
      titulo: "Amizade e pertencimento",
      descricao: "O treino também é um espaço de convivência, troca e construção de vínculos, onde cada aluno encontra seu lugar e cresce junto com o grupo.",
      imagem: "/ambiente/demontrandotecnica3.png",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
    <TurmaDetail
      turmaName="Turma Juvenil"
      descricao="Informações sobre a Turma Juvenil..."
      imagemPrincipal="/ambiente/circulo2.png"
      tecnicas={tecnicas}
      textoDescritivo="Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma
      Texto sobre a turma Texto sobre a turma Texto sobre a turma Texto sobre a turma "
      videoUrl="/videos/exemplo2.mp4"
    />
    </main>
  );
}