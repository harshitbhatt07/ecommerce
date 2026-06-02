import { Header } from "../component/Header";
import { Herosection } from "../component/HeroSection";
import { Product } from "../component/Product";
import { Footer } from "../component/Footer";

export const Home = () => {
  return (
    <>
      <Header />
      <Herosection />
      <Product />
      <Footer />
    </>
  );
};