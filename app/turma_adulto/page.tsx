
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaAdulto() {
  const tecnicas = [
    {
      
      titulo: "Título 1",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/mateusjoice.png",
    },
    {
      titulo: "Título 2",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/demontrandotecnica.png",
    },
    {
      titulo: "Título 3",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/ganhandocertificado.png",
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