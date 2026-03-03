import React from "react";
import HeroImg from "../assets/images/hero-illustration.svg";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-36 md:pt-32 md:pb-24 min-h-[80dvh] flex items-center overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative">
        <div className="flex flex-col justify-center py-14 md:py-0 order-2 md:order-1">
          <div className="text-center md:text-left space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight md:leading-snug">
              Tudo o que sua tecnologia precisa,
              <span className="text-primary"> em um só lugar.</span>
            </h1>
            <p className="text-gray-600 xl:max-w-[500px]">
              Sua tecnologia em boas mãos. Atendimento especializado e
              compromisso com o funcionamento do seu negócio em Cachoeirinha e
              região.
            </p>
            <div className="flex justify-center items-center gap-8 md:justify-start !mt-4">
              <a
                href="#contato"
                className="bg-primary text-white font-semibold py-3 px-6 rounded-md hover:scale-110 duration-300 flex items-center gap-2 mt-4"
              >
                Solicitar Suporte Agora
              </a>
              <a
                href="#servicos"
                className="border-2 border-primary text-primary font-semibold py-3 px-6 rounded-md hover:scale-110 duration-300 flex items-center gap-2 mt-4"
              >
                Ver Soluções Técnicas
              </a>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center relative md:-mt-10 order-1 md:order-2">
          <div className="absolute w-80 h-80 bg-primary/15 rounded-full blur-3xl -z-10"></div>
          <img
            src={HeroImg}
            alt="Suporte Técnico Tecnosupri"
            className="w-[400px] md:w-[550px] xl:w-[700px] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
