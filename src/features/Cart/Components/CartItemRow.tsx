import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '../types';
import { INVENTORY_LIMITS } from '../../../config/constants';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { product, quantity, selectedMonogram } = item;
  const unitPrice = Number(product?.price ?? 0);
  const lineTotal = unitPrice * quantity;

  return (
    <div className="flex items-center gap-6 p-6 bg-[#FFFFFF] border border-[#EAE4D5] transition-luxury hover:border-[#4A4A4A]">
      <div className="w-20 h-24 bg-[#F8F7F4] flex-shrink-0 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
      </div>

      <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-serif-editorial tracking-wide text-[#1E1E1E]">{product.name}</h3>
          <p className="text-[11px] text-[#4A4A4A]/60 mt-0.5 tracking-wider uppercase">{product.sku}</p>
          {selectedMonogram && (
            <span className="inline-block bg-[#F8F7F4] border border-[#EAE4D5] text-[10px] tracking-widest px-2 py-0.5 mt-2 text-[#1E1E1E]">
              MONOGRAM: {selectedMonogram}
            </span>
          )}
        </div>

        <div className="flex items-center space-x-8 self-end md:self-center">
          <div className="flex items-center border border-[#EAE4D5] bg-[#F8F7F4]">
            <button
              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
              disabled={quantity <= 1}
              className="p-2 text-[#4A4A4A] hover:bg-[#EAE4D5] disabled:opacity-30 transition-luxury cursor-pointer"
            >
              <Minus size={12} />
            </button>
            <span className="px-3 text-xs font-medium text-[#1E1E1E] min-w-[1.5rem] text-center">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
              disabled={quantity >= INVENTORY_LIMITS.MAX_PER_ITEM_QUANTITY}
              className="p-2 text-[#4A4A4A] hover:bg-[#EAE4D5] disabled:opacity-30 transition-luxury cursor-pointer"
            >
              <Plus size={12} />
            </button>
          </div>

          <div className="text-right min-w-[5rem]">
            <span className="text-xs font-semibold text-[#1E1E1E]">${lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </div>

          <button
            onClick={() => onRemove(product.id)}
            className="text-[#4A4A4A]/40 hover:text-red-800 p-1 transition-colors cursor-pointer"
            aria-label="Remove item"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}