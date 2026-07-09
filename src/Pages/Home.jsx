import Hero from "../component/HeroBanner";
import Brands from "../component/BrandSection";
import ProductCard from "../component/ProductCard";
import TrandingCollection from "../component/TrandingCollection";
import Newsletter from "../component/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <Brands />
      <ProductCard />
      <TrandingCollection />
      <Newsletter />
    </>
  );
};

export default Home;