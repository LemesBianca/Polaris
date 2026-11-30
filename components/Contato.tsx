export default function Contato() {
  return (
    <div>
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl font-bold mb-5">
            Contato
          </h1>
        </div>
        <div className="flex flex-wrap justify-center gap-20 md:gap-20">
             <a
          href="https://wa.me/5551992060340"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 px-6 py-3 border border-zinc-800 rounded-full text-zinc-300
                      hover:bg-white hover:text-black transition-all duration-300"
        >
          WhatsApp
        </a>

        </div>
      </main>
    </div>
  );
}