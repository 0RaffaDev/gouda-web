import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Picadas from "./components/Picadas";
import Catalogo from "./components/Catalogo";
import ElLocal from "./components/ElLocal";
import Ubicacion from "./components/Ubicacion";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <Hero />
        <Picadas />
        <Catalogo />
        <ElLocal />
        <Ubicacion />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
