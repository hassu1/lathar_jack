import Image from "next/image";

export default function AboutText(){
    return(
        <>
        <section className="relative w-full pb-5">
            <div className="grid grid-cols-12 items-center ">
                 <div className="col-span-12 sm:col-span-12 md:col-span-7 lg:col-span-7 xl:col-span-6">
                    <Image
                    src={'/assets/img/pg.png'}
                    className=""
                    alt="Logo"
                    width={800}
                    height={600}
                    />
                </div>
                 <div className="col-span-12 sm:col-span-12 md:col-span-5 lg:col-span-5 xl:col-span-5 p-4">
                    <h2 className="font-semibold text-4xl">INSPIRED BY HERITAGE. BUILT FOR <span>GENERATIONS.</span></h2>
                    <p className="text-black font-normal text-[15px] mt-5">GENUINE FULL GRAIN LEATHER. DURABLE HARDWARE AND FINISHINGS. IF IT BEARS THE TGL NAME, IT’S MADE FOR THE LONG HAUL.</p>
                    <button className="bg-amber-900 text-white font-bold text-[13px] p-2 mt-5 rounded-[5px]">Signature Deals</button>
                </div>
                
            </div>
        </section>
        </>
    )
}