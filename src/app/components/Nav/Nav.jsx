'use client'
import Link from "next/link";
import { useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import CartDropdown from "./CartDropdown";
import ContactForm from "../ContactForm/ContactForm";

export default function Nav() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Ny state for mobilmeny
  const cartRef = useRef(null);
  
  const toggleCart = () => setIsCartOpen((prev) => !prev);
  const toggleContact = () => {
    setIsContactOpen((prev) => !prev);
    setIsMenuOpen(false); // Lukk mobilmenyen hvis man åpner kontakt
  };
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (cartRef.current && !cartRef.current.contains(event.target)) {
      setIsCartOpen(false);
    }
  };

  const cartItems = useSelector((state) => state.cart.value);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Hindre scrolling når mobilmenyen er åpen
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <nav className="bg-black shadow-md py-4 px-6 flex items-center justify-between relative z-[1000]">
      <div className="flex-shrink-0">
        <Link href="/">
          <img src="/logo.svg" alt="Proper Tee Logo" className="h-12 w-auto" />
        </Link>
      </div>

      {/* DESKTOP LINKS - Skjules på mobil */}
      <div className="hidden md:flex space-x-8">
        <Link href="/shop" className="text-white hover:text-[#D43F3F] transition-colors uppercase text-sm tracking-widest">Tøj</Link>
        <Link href="/about" className="text-white hover:text-[#D43F3F] transition-colors uppercase text-sm tracking-widest">Om Os</Link>
      </div>

      {/* DESKTOP ACTIONS - Skjules på mobil */}
      <div className="hidden md:flex items-center space-x-4 relative">
        <button 
          onClick={toggleContact}
          className="bg-[#D43F3F] text-black px-4 py-2 rounded hover:brightness-110 transition-all font-medium uppercase text-sm tracking-widest"
        >
          Kontakt Os
        </button>

        <div className="bg-[#D43F3F] rounded-full p-2 relative" ref={cartRef}>
          <svg className="w-6 h-6 text-black cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24" onClick={toggleCart}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
          </svg>
          <span className="absolute top-0 right-0 bg-black text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center transform translate-x-1/2 -translate-y-1/2">
            {cartItems.length > 0 ? cartItems.length : ""}
          </span>
          {isCartOpen && <CartDropdown />}
        </div>
      </div>

      {/* HAMBURGER KNAPP - Vises bare på mobil */}
      <button 
        className="md:hidden text-white z-[1001]" 
        onClick={toggleMenu}
        aria-label="Toggle Menu"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isMenuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          )}
        </svg>
      </button>

      {/* MOBIL MENY SLIDE-IN */}
      <div className={`fixed inset-0 bg-black z-[1000] flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <img src="/logo.svg" alt="Logo" className="h-20 w-auto mb-4" />
        
        <Link href="/shop" onClick={() => setIsMenuOpen(false)} className="text-2xl text-white uppercase tracking-[0.3em] hover:text-[#D43F3F]">Tøj</Link>
        <Link href="/about" onClick={() => setIsMenuOpen(false)} className="text-2xl text-white uppercase tracking-[0.3em] hover:text-[#D43F3F]">Om Os</Link>
        
        <button 
          onClick={toggleContact}
          className="text-2xl text-[#D43F3F] uppercase tracking-[0.3em] font-bold"
        >
          Kontakt Os
        </button>

        {/* Kurv-ikon i mobilmeny */}
        <div className="relative mt-4" onClick={() => {setIsMenuOpen(false); toggleCart();}}>
           <div className="bg-[#D43F3F] rounded-full p-4 relative">
              <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5H19M7 13v8a2 2 0 002 2h10a2 2 0 002-2v-3" />
              </svg>
              <span className="absolute top-0 right-0 bg-white text-black text-sm font-black rounded-full w-6 h-6 flex items-center justify-center transform translate-x-1/4 -translate-y-1/4">
                {cartItems.length}
              </span>
           </div>
        </div>
      </div>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </nav>
  );
}