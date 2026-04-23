'use client'
import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity } from "@/app/store/features/cartSlice";
import Link from "next/link";
import Image from "next/image";

export default function CartDropdown() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.value);
  
  const itemMap = new Map();
  cartItems.forEach((item) => {
    const id = item.id;
    if (itemMap.has(id)) {
      itemMap.get(id).quantity += 1;
    } else {
      itemMap.set(id, { quantity: 1, item });
    }
  });

  const newCart = Array.from(itemMap.values());

  const totalPrice = cartItems.reduce((acc, curr) => acc + Number(curr.price), 0);

  return (
    <div className="absolute right-0 mt-4 w-80 bg-[#0a0a0a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-2xl p-5 z-[1001]">
      <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-bold">Din Kurv</h3>
      
      {cartItems.length > 0 ? (
        <>
          <ul className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {newCart.map(({ item, quantity }) => (
              <li key={item.id} className="flex justify-between items-center border-b border-white/5 py-4 last:border-0">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white uppercase tracking-wider">{item.name}</span>
                  <span className="text-xs text-[#D43F3F] font-bold mt-1">${item.price}</span>
                </div>
                
                <div className="flex items-center space-x-3 bg-white/5 rounded-full px-3 py-1 border border-white/10">
                  <button
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="text-white hover:text-[#D43F3F] transition-colors font-bold text-lg"
                  >
                    −
                  </button>
                  <span className="text-xs font-bold text-white w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="text-white hover:text-[#D43F3F] transition-colors font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-white/10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm uppercase tracking-widest text-white/50">Total</span>
              <span className="text-lg font-bold text-white">${totalPrice}</span>
            </div>
            
            <Link 
              href="/checkout" 
              className="block w-full bg-[#D43F3F] text-white text-center py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:brightness-110 transition-all active:scale-95"
            >
              Go to checkout
            </Link>
          </div>
        </>
      ) : (
        <div className="py-8 text-center">
          <p className="text-sm text-white/30 italic uppercase tracking-widest">Kurven er tom</p>
        </div>
      )}
    </div>
  );
}