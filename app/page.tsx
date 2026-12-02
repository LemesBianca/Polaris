import Header from "@/components/Header";
import Capa from "@/components/Capa";
import Taekwondo from "@/components/Taekwondo";
import Turmas from "@/components/Turmas";
import Mestra from "@/components/Mestra";
import Metodologia from "@/components/Metodologia";
import Ambiente from "@/components/Ambiente";
import Feedbacks from "@/components/Feedbacks";
import Contato from "@/components/Contato";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto border border-zinc-800 rounded-[40px] space-y-1">
        <Header />
        <Capa />
        <Taekwondo />
        <Turmas />
        <Mestra />
        <Metodologia />
        <Ambiente />
        <Feedbacks />
        <Contato />
      </div>
    </main>
  );
}