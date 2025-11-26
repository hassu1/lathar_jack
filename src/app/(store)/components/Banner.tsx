import Image from "next/image";

export default function Banner(){
    return(
        <>
        <section className="relative w-full h-[450px]">
            <Image src={'/assets/img/bgg.png'} className="w-100 h-80 object-cover hidden sm:hidden md:block lg:block xl:block "  alt="banner" fill/>
            <Image src={'/assets/img/bgg.png'} className="w-full h-full object-cover block sm:block md:hidden lg:hidden xl:hidden"  alt="banner" height={450} width={600}/>
        </section>
        </>
    )
}