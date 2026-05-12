import { CartProvider } from "./contexts/CartContext";
import NavbarDesktop from "./Componenets/HeaderDesktop";
import NavbarMobile from "./Componenets/HeaderMobile";
import HeroSection from "./Componenets/HeroSection";
import CategoryGrid from "./Componenets/CategoryGrid";
import CategorySliders from "./Componenets/CategorySliders";
import Footer from "./Componenets/Footer";

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <NavbarDesktop />
        <NavbarMobile />

        <main className="flex-1 pb-28 md:pb-0">
          {/* pb-28 mobile ke liye bottom space */}
          <HeroSection />   
          <CategoryGrid />
          <CategorySliders />
        </main>

        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
