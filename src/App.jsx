import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/Products";
import Deals from "./components/Deals";
import Features from "./components/Features";
import Reviews from "./components/Reviews";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <AnnouncementBar />

      <Header />

      <main>
        <Hero />

        <Categories />

        <Products />

        <Deals />

        <Features />

        <Reviews />

        <Newsletter />
      </main>

      <Footer />
    </>
  );
}

export default App;