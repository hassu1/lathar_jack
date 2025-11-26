import { Suspense } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import BrandName from "../components/BrandName";
import Listing from "../components/Listing";


export default function AllProducts(){
    return(
        <>
        <Header />
            <Suspense fallback={<div>Loading...</div>}>
               <Listing />
            </Suspense>
        <Footer />
        </>
    )
}