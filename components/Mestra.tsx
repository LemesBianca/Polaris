export default function Mestra() {
  return (
    <div>
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl font-bold mb-5">
            Mestra
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-3 md:gap-10 items-center">
          
          <div className="space-y-3 order-2">
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre a mestra.
                </p>
            </div>
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre a mestra.
                </p>
            </div>
            <div className="rounded-xl border p-4">
                <p className="text-white text-xs sm:text-sm md:text-base">
                Informações sobre a mestra.
                </p>
            </div>
          </div>

          <div className="flex justify-center min-w-0">
            <video
            src="/video_exemplo.mp4"
            controls
            muted={false}
            className="aspect-square w-auto md:h-128 md:object-cover rounded-3xl"
            />
          </div>
        </div>
      </main>
    </div>
  );
}