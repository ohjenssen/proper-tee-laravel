import Hero from "./components/Hero/Hero";
import Banner from "./components/Banner/Banner";
import Footer from "./components/Footer/Footer";
import Brands from "./components/Brands/Brands";

export default function Home() {
  return (
    <main>
      <Hero />
      <Banner />
      <Brands />
      <Footer />
    </main>
  );
}