import type { Product } from '../types';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <Card className="group flex flex-col justify-between">
      <div>
        <div className="relative aspect-[4/5] w-full bg-[#F8F7F4] overflow-hidden -mx-6 -mt-6 border-b border-[#EAE4D5]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-102 mix-blend-multiply"
            loading="lazy"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-[#F8F7F4]/90 backdrop-blur-[1px] flex items-center justify-center">
              <span className="text-[10px] tracking-[0.25em] text-[#4A4A4A] font-medium uppercase border border-[#EAE4D5] px-4 py-2 bg-[#FFFFFF]">
                AWAITING RESTOCK
              </span>
            </div>
          )}
        </div>

        <Card.Content>
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-sm font-serif-editorial tracking-wide text-[#1E1E1E]">
              {product.name}
            </h3>
            <span className="text-xs font-semibold text-[#1E1E1E]">${product.price.toLocaleString()}</span>
          </div>
          <p className="text-[10px] text-[#4A4A4A]/60 mt-0.5 tracking-widest uppercase">{product.sku}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#4A4A4A]/70">
            <span>{product.inStock ? `${product.quantity} in stock` : 'Out of stock'}</span>
            <span className="font-semibold text-[#1E1E1E]">{product.category}</span>
          </div>
          <p className="text-xs text-[#4A4A4A] mt-3 font-light leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </Card.Content>
      </div>

      <div className="mt-6 pt-4 border-t border-[#F8F7F4]">
        <Button
          variant="secondary"
          className="w-full opacity-90 group-hover:opacity-100 group-hover:bg-[#1E1E1E] group-hover:text-[#FFFFFF]"
          disabled={!product.inStock}
          onClick={() => onSelect(product)}
        >
          VIEW SPECIFICATIONS
        </Button>
      </div>
    </Card>
  );
}