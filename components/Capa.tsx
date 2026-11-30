import Link from "next/link";
export default function Capa() {
  return (
    <div>
      <main className="flex justify-center bg-black text-white p-2 md:p-8">
        <div className="max-w-7xl mx-auto p-1 md:p-12">
            <div className="flex justify-center mb-5">
                <div className="rounded-[40px] p-4 max-w-4xl w-full flex justify-center">
                    <img
                    src="/Polaris.png"
                    alt="Logo"
                    className="h-60 object-contain"
                    />
                </div>
            </div>

            <Link
              href="/ambiente_aluno"
              className=" py-3 max-w-4xl w-full flex justify-center border border-zinc-500 rounded-[10px]
              text-white font-medium hover:scale-105 transition-all duration-300
              "
            >
              Ambiente do aluno
            </Link>
        </div>
      </main>
    </div>
  );
}