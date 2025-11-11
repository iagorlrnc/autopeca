import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await addToCart(product);
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div
      onClick={() => onViewDetails(product)}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
    >
      <div className="relative overflow-hidden bg-slate-100 h-48">
        <img
          src={product.images[0] || 'https://images.pexels.com/photos/4480464/pexels-photo-4480464.jpeg'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{discount}%
          </div>
        )}
        {product.is_original && (
          <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs font-semibold">
            Original
          </div>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-orange-500 hover:text-white"
        >
          <Heart size={18} />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-slate-800 mb-1 line-clamp-2 group-hover:text-orange-500 transition">
          {product.name}
        </h3>
        <p className="text-xs text-slate-500 mb-3">Cód: {product.code}</p>

        <div className="mb-3">
          {product.original_price && (
            <p className="text-sm text-slate-400 line-through">
              R$ {product.original_price.toFixed(2)}
            </p>
          )}
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-slate-800">
              R$ {product.price.toFixed(2)}
            </p>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            ou 12x de R$ {(product.price / 12).toFixed(2)}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition flex items-center justify-center gap-2 font-semibold"
          >
            <ShoppingCart size={18} />
            Adicionar
          </button>
        </div>

        {product.stock < 10 && product.stock > 0 && (
          <p className="text-xs text-red-600 mt-2">
            Últimas {product.stock} unidades!
          </p>
        )}
        {product.stock === 0 && (
          <p className="text-xs text-red-600 mt-2 font-semibold">
            Produto esgotado
          </p>
        )}
      </div>
    </div>
  );
}
