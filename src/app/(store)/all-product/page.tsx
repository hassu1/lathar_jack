import { Suspense } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Listing from "./components/Listing";
import AllListing from "./components/AllListing";

export default function ProductAll(){
    return(
        <>
            <Header />
                   <Suspense fallback={<div>Loading...</div>}>
                    <AllListing />
                    </Suspense>
            <Footer />
        </>
    )
}