'use client'
import { useSelector, useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity } from "@/app/store/features/cartSlice";

export default function CartDropdown() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.value);
  const itemMap = new Map();
  // Map er noe innebygd i JavaScript, 
  // har mange smarte metoder, du brukte det i GrantOne praksis

  cartItems.forEach((item) => {
      const id = item.id;
      // bare få tak i id

      if(itemMap.has(id)){ // Sjekk om id'en eksisterer i kartet
          itemMap.get(id).quantity += 1; // hvis den eksisterer så tar vi tak i mappet med samme id og øker kvantiteten
      } else {
          itemMap.set(id, {quantity: 1, item}); // hvis den ikke er der fra før, så legg den til (dette er da det som skjer første gang man legger til en t-skjorte)
      }
  })

  const newCart = Array.from(itemMap.values());

  return (
    <div className="absolute right-0 mt-2 w-100 bg-white shadow-lg rounded-lg p-4 z-50">
      {cartItems.length > 0 ? (
        <ul>
          {newCart.map(({item, quantity}) => (
            <li key={item.id} className="flex justify-between items-center border-b py-2">
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
              <span className="text-sm font-semibold text-gray-900">${item.price}</span>
                            <div className="flex items-center space-x-2">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600 transition duration-200"
                >
                  −
                </button>
                <span className="text-sm font-semibold text-gray-900">{quantity}</span>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600 transition duration-200"
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">Handlekurven er tom.</p>
      )}
    </div>
  );
}