
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaJuvenil() {
  const tecnicas = [
    {
      titulo: "Título 1",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/sentido.png",
    },
    {
      titulo: "Título 2",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/demontrandotecnica3.png",
    },
    {
      titulo: "Título 3",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/carolchute.png",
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