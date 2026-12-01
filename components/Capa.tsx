import Link from "next/link";
export default function Capa() {
  return (
    <div>
      <main className="flex justify-center bg-black text-white p-2 md:p-8">
        <div className="max-w-7xl mx-auto p-1 md:p-12 w-full">
            <div className="flex justify-end mb-2">
                <Link
                  href="/ambiente_aluno"
                  className="inline-flex justify-center border border-yellow-500 rounded-[10px] px-4 py-2
                  bg-yellow-500 text-black font-medium hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
                >
                  Ambiente do aluno
                </Link>
            </div>
            <div className="flex justify-center mb-5">
                <div className="rounded-[40px] p-4 max-w-4xl w-full flex justify-center">
                    <img
                    src="/polaris.png"
                    alt="Logo"
                    className="h-60 object-contain"
                    />
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}