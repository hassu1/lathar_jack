
import Footer from '@components/app/(store)/components/Footer';
import Header from '@components/app/(store)/components/Header';
import Detail from '@components/app/(store)/product/components/Detail';
import { Suspense } from "react";

export default function VehicleDetails(){
    return(
        <>
            <Header />

            <Suspense fallback={<div>Loading...</div>}>
                <Detail />
            </Suspense> 

            <Footer />

        </>
    )
}