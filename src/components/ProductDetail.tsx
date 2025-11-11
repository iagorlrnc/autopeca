import { useState } from 'react';
import { X, ShoppingCart, Heart, Star, Truck, Shield, CreditCard } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleAddToCart = async () => {
    for (let i = 0; i < quantity; i++) {
      await addToCart(product);
    }
  };

  const discount = product.original_price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold text-slate-800">Detalhes do Produto</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="bg-slate-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.images[selectedImage] || product.images[0]}
                    alt={product.name}
                    className="w-full h-96 object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`rounded-lg overflow-hidden border-2 transition ${
                          selectedImage === index ? 'border-orange-500' : 'border-slate-200'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-20 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex gap-2 mb-3">
                  {product.is_original && (
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Original
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                  {product.name}
                </h1>

                <p className="text-slate-600 mb-4">
                  Código: <span className="font-semibold">{product.code}</span>
                </p>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
                      />
                    ))}
                  </div>
                  <span className="text-slate-600 text-sm">(128 avaliações)</span>
                </div>

                <div className="bg-slate-50 rounded-lg p-6 mb-6">
                  {product.original_price && (
                    <p className="text-slate-400 line-through text-lg mb-1">
                      R$ {product.original_price.toFixed(2)}
                    </p>
                  )}
                  <div className="flex items-baseline gap-3 mb-2">
                    <p className="text-4xl font-bold text-orange-500">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="text-slate-600">
                    ou <span className="font-semibold">12x de R$ {(product.price / 12).toFixed(2)}</span> sem juros
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Quantidade
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-slate-100 transition"
                      >
                        -
                      </button>
                      <span className="px-6 py-2 font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-slate-100 transition"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm text-slate-600">
                      {product.stock} disponíveis
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 mb-6">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-orange-500 text-white py-4 rounded-lg hover:bg-orange-600 transition flex items-center justify-center gap-2 font-semibold text-lg"
                  >
                    <ShoppingCart size={24} />
                    Adicionar ao Carrinho
                  </button>
                  <button className="bg-slate-200 text-slate-700 p-4 rounded-lg hover:bg-slate-300 transition">
                    <Heart size={24} />
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-slate-700">
                    <Truck className="text-orange-500" size={24} />
                    <div>
                      <p className="font-semibold">Frete Grátis</p>
                      <p className="text-sm text-slate-600">Para compras acima de R$ 200</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <Shield className="text-orange-500" size={24} />
                    <div>
                      <p className="font-semibold">Garantia de Qualidade</p>
                      <p className="text-sm text-slate-600">Produto com garantia de fábrica</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <CreditCard className="text-orange-500" size={24} />
                    <div>
                      <p className="font-semibold">Pagamento Seguro</p>
                      <p className="text-sm text-slate-600">Parcele em até 12x sem juros</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-3">Descrição</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {product.category && (
                  <div className="border-t pt-6 mt-6">
                    <div className="flex items-center gap-2 text-slate-600">
                      <span>Categoria:</span>
                      <span className="font-semibold text-slate-800">{product.category.name}</span>
                    </div>
                    {product.brand && (
                      <div className="flex items-center gap-2 text-slate-600 mt-2">
                        <span>Marca:</span>
                        <span className="font-semibold text-slate-800">{product.brand.name}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
