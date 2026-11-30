
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaJuvenil() {
  const tecnicas = [
    {
      titulo: "Técnica 1",
      descricao: "Informações Informações...",
      imagem: "/ambiente/halloween.jpg",
    },
    {
      titulo: "Técnica 2",
      descricao: "Informações Informações...",
      imagem: "/ambiente/porta.jpeg",
    },
    {
      titulo: "Técnica 3",
      descricao: "Informações Informações...",
      imagem: "/ambiente/quebramento.jpeg",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
    <TurmaDetail
      turmaName="Turma Juvenil"
      descricao="Informações sobre a Turma Juvenil..."
      imagemPrincipal="/ambiente/halloween.jpg"
      tecnicas={tecnicas}
      textoDescritivo="Texto descritivo centralizado sobre a Turma Juvenil. Aqui você pode adicionar mais informações sobre a turma, seus objetivos e atividades."
      videoUrl="/videos/exemplo2.mp4"
    />
    </main>
  );
}