import React from 'react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-[#050505] text-[#e1e1e1] relative overflow-hidden">
      <div className="section-padding container relative z-10">
        
        {/* Call to Action */}
        <div className="mb-32 flex flex-col items-center text-center">
            <h2 className="text-[5vw] leading-none mb-8 font-serif-italic">Quer agendar seu carro?</h2>
            <a href="mailto:contato@lineamotor.com.br" className="text-[8vw] md:text-[10vw] font-bold leading-none hover:text-white transition-colors duration-300 stroke-text hover:stroke-0 border-b-2 border-transparent hover:border-white">
                FALE CONOSCO
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-[Syne] font-bold block mb-8">Linea Motor</span>
            <p className="max-w-xs text-gray-500 text-lg leading-relaxed">
              Estética automotiva com foco em proteção de pintura, correção e acabamento premium. Processo transparente, resultado de vitrine.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-8">Mapa do site</h4>
            <ul className="space-y-4 text-gray-400">
              {[
                { label: 'Projetos', href: '#projetos' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Sobre', href: '#sobre' },
                { label: 'Manifesto', href: '#manifesto' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors text-lg">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
             <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-8">Contato</h4>
             <ul className="space-y-4 text-gray-400">
              <li>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-lg">Instagram</a>
              </li>
              <li>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors text-lg">WhatsApp</a>
              </li>
              <li>
                <a href="mailto:contato@lineamotor.com.br" className="hover:text-white transition-colors text-lg">E-mail</a>
              </li>
              <li>
                <a href="tel:+5511999999999" className="hover:text-white transition-colors text-lg">Telefone</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-32 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
            <span>© 2026 Linea Motor • São Paulo, SP</span>
            <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Política de privacidade</a>
                <a href="#" className="hover:text-white">Termos de uso</a>
            </div>
        </div>
      </div>
      
      {/* Giant Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-5">
         <h1 className="text-[30vw] leading-[0.7] font-black text-center translate-y-[20%]">MOTOR</h1>
      </div>
    </footer>
  );
}