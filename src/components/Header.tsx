import { Search, ShoppingCart, Heart, User, Menu } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

interface HeaderProps {
  onCartClick: () => void;
  onCategoriesClick: () => void;
}

export default function Header({ onCartClick, onCategoriesClick }: HeaderProps) {
  const { totalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-gradient-to-r from-slate-800 to-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-orange-500 flex items-center gap-2">
              <span className="text-3xl">⚙️</span>
              AutoPeças Tocantins
            </h1>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar por peça, veículo, marca..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 hover:text-orange-500 transition">
              <User size={24} />
              <span className="hidden md:block text-sm">Entrar</span>
            </button>

            <button className="hover:text-orange-500 transition">
              <Heart size={24} />
            </button>

            <button
              onClick={onCartClick}
              className="relative hover:text-orange-500 transition"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="border-t border-slate-700 py-3">
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <a href="#" className="hover:text-orange-500 transition font-semibold">
                Início
              </a>
            </li>
            <li>
              <button
                onClick={onCategoriesClick}
                className="hover:text-orange-500 transition font-semibold flex items-center gap-1"
              >
                <Menu size={16} />
                Produtos
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Promoções
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Marcas
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Contato
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500 transition">
                Suporte
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="bg-orange-500 py-2">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-semibold">
            🚚 FRETE GRÁTIS para o Tocantins em compras acima de R$ 200,00
          </p>
        </div>
      </div>
    </header>
  );
}
