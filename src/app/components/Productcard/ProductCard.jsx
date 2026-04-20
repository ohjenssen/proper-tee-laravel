'use client'
import Image from "next/image";
import Link from "next/link";
import { addToCart } from "@/app/store/features/cartSlice";
import { useDispatch, useSelector } from "react-redux";

export default function ProductCard({ product }) {
  const {
    id = "1",
    name = "Product Name",
    price = "Price",
    image = "/whiteShirt.svg",
    alt = "Product image",
  } = product;

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.value);

  function handleClick(){
    console.log(newCart);
  }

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
    <div className="max-w-[300px] overflow-hidden rounded-[1.5rem] border border-[#D43F3F] bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-[0_20px_60px_rgba(212,63,63,0.18)]">
      <Link href={`/shop/${id}`} className="cursor-pointer block no-underline">
        <div className="mb-4 flex h-[250px] items-center justify-center overflow-hidden rounded-[1rem] bg-white/5">
          <Image
            src={image}
            alt={alt}
            width={250}
            height={250}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>

        <h3 className="mb-2 text-lg font-medium uppercase tracking-[0.08em] text-white">
          {name === "Product Name" ? (
            <span className="italic text-white/50">{name}</span>
          ) : (
            name
          )}
        </h3>
      </Link>

      <p className="text-lg font-semibold text-[#D43F3F]">
        {price === "Price" ? (
          <span className="italic text-white/50">{price}</span>
        ) : (
          `$${price}`
        )}
      </p>
      <button onClick={() => dispatch(addToCart(product), handleClick())} className="cursor-pointer">Add to cart +</button>
    </div>
  );
}
