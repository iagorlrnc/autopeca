import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4 text-orange-500">
              AutoPeças Tocantins
            </h3>
            <p className="text-sm mb-4">
              Sua loja de confiança para autopeças de qualidade no Tocantins.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-orange-500 transition">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-orange-500 transition">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Links Úteis</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-500 transition">
                  Trocas e Devoluções
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Atendimento</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-orange-500" />
                (63) 3000-0000
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-orange-500" />
                contato@autopecas.com.br
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-orange-500 mt-1" />
                <span>Palmas - TO<br />Centro</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Pagamento</h4>
            <p className="text-sm mb-3">Aceitamos:</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-slate-800 px-3 py-1 rounded">PIX</span>
              <span className="bg-slate-800 px-3 py-1 rounded">Boleto</span>
              <span className="bg-slate-800 px-3 py-1 rounded">Visa</span>
              <span className="bg-slate-800 px-3 py-1 rounded">Master</span>
              <span className="bg-slate-800 px-3 py-1 rounded">Elo</span>
            </div>
            <div className="mt-4">
              <p className="text-xs text-slate-400">Parcele em até 12x sem juros</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
          <p>© 2024 AutoPeças Tocantins. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
