import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Wrench, Disc, Zap, Lightbulb, Circle, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Product, Category } from '../types';
import ProductCard from './ProductCard';

interface HomeProps {
  onProductClick: (product: Product) => void;
  onCategoryClick: (categorySlug: string) => void;
}

const banners = [
  {
    title: 'FRETE GRÁTIS',
    subtitle: 'Para todo o Tocantins em compras acima de R$ 200',
    bg: 'from-blue-600 to-blue-800'
  },
  {
    title: 'DESCONTOS ESPECIAIS',
    subtitle: 'Até 40% OFF em pneus e filtros',
    bg: 'from-orange-600 to-red-600'
  },
  {
    title: 'PARCELE EM 12X',
    subtitle: 'Sem juros em todos os produtos',
    bg: 'from-slate-700 to-slate-900'
  }
];

const categoryIcons: Record<string, any> = {
  motor: Wrench,
  freios: Disc,
  suspensao: Package,
  eletrica: Zap,
  iluminacao: Lightbulb,
  pneus: Circle,
  acessorios: Package
};

export default function Home({ onProductClick, onCategoryClick }: HomeProps) {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    loadCategories();
    loadFeaturedProducts();

    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const loadCategories = async () => {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (data) setCategories(data);
  };

  const loadFeaturedProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(*),
        brand:brands(*)
      `)
      .eq('featured', true)
      .limit(8);

    if (data) setFeaturedProducts(data);
  };

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative h-80 overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentBanner ? 'translate-x-0' : index < currentBanner ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            <div className={`w-full h-full bg-gradient-to-r ${banner.bg} flex items-center justify-center text-white`}>
              <div className="text-center">
                <h2 className="text-5xl font-bold mb-4">{banner.title}</h2>
                <p className="text-2xl">{banner.subtitle}</p>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevBanner}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition"
        >
          <ChevronLeft size={32} className="text-white" />
        </button>

        <button
          onClick={nextBanner}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition"
        >
          <ChevronRight size={32} className="text-white" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentBanner(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentBanner ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
          Categorias
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-16">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] || Package;
            return (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.slug)}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center gap-3 group hover:bg-orange-500"
              >
                <div className="bg-orange-100 p-4 rounded-full group-hover:bg-white transition">
                  <Icon size={32} className="text-orange-500" />
                </div>
                <span className="font-semibold text-slate-800 group-hover:text-white transition text-center">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>

        <h2 className="text-3xl font-bold text-slate-800 mb-8">
          Produtos em Destaque
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onProductClick}
            />
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Não encontrou o que procura?</h3>
          <p className="text-lg mb-6">Entre em contato conosco pelo WhatsApp</p>
          <button className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition font-semibold text-lg">
            (63) 3000-0000
          </button>
        </div>
      </div>
    </div>
  );
}
