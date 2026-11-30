
import TurmaDetail from "@/components/TurmaDetail";

export default function TurmaKids() {
  const tecnicas = [
    {
      titulo: "Título 1",
      descricao: "Informações Informações...Informações Informações...Informações Informações",
      imagem: "/ambiente/circulo.png",
    },
    {
      titulo: "Título 2",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/kids.png",
    },
    {
      titulo: "Título 3",
      descricao: "Informações Informações...Informações Informações...Informações Informações...",
      imagem: "/ambiente/quebramentole.png",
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