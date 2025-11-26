import Header from "@components/app/(store)/components/Header";
import Banner from "@components/app/(store)/components/Banner";
import AboutText from "./components/AboutText";
import ProductDesign from "./components/ProductDesign";
import BestSeller from "./components/BestSeller";
import Footer from "./components/Footer";

export default function Homepage() {
  return (
    <>
    <Header />
    <Banner />
    <AboutText />
     <ProductDesign />
     <BestSeller />
     <Footer />
    </>
  );
}
