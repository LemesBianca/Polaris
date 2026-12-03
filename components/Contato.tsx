export default function Contato() {
  return (
    <div id="contato" className="scroll-mt-20">
      <main className="bg-black text-white p-4">
        <div className="max-w-7xl mx-auto p-3 md:p-12">
          <h1 className="flex justify-center text-3xl text-yellow-500 font-bold mb-5">
            Contato
          </h1>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-stretch md:items-center gap-4 md:gap-20 px-4 pb-24 md:pb-10">
            <a
              href="https://www.instagram.com/ct_polaris/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-yellow-500 rounded-full bg-yellow-500
                          text-center text-black font-medium text-base
                          hover:bg-yellow-400 transition-all duration-300"
            >
              Instagram
            </a>

             <a
              href="https://wa.me/5551992060340"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-yellow-500 rounded-full bg-yellow-500
                          text-center text-black font-medium text-base
                          hover:bg-yellow-400 transition-all duration-300"
            >
              WhatsApp
            </a>

            <a
              href="https://www.google.com/maps/dir//Centro+de+Treinamento+Polaris,+R.+S%C3%A3o+Luiz,+564+-+Lj+2+-+Jardim,+Sapucaia+do+Sul+-+RS,+93220-400/@-29.8284662,-51.1452867,15.5z/data=!4m8!4m7!1m0!1m5!1m1!1s0x95196f6b44577da9:0x34915d97d41b4925!2m2!1d-51.1440422!2d-29.8262385?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-yellow-500 rounded-full bg-yellow-500
                          text-center text-black font-medium text-base
                          hover:bg-yellow-400 transition-all duration-300"
            >
              Endereço
            </a>

        </div>
      </main>
    </div>
  );
}