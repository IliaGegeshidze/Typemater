import Header from "./components/Header";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Features from "./components/Features";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
