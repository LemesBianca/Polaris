import Gallery from "./Gallery";

export default function Ambiente() {
  return (
    <div>
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl font-bold mb-5">
            Ambiente
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-3 md:gap-10 items-center">
          
          <div className="space-y-3 order-1">
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre o ambiente.
                </p>
            </div>
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre o ambiente.
                </p>
            </div>
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre o ambiente.
                </p>
            </div>
          </div>

          <div className="order-2">
            <Gallery
              images={[
                "/ambiente/lilian1.png",
                "/ambiente/demontrandotecnica2.png",
                "/ambiente/halloween.jpg",
                "/ambiente/demontrandotecnica3.png"
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}