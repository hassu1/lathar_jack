import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      <section className="relative w-full bg-black pt-15 pb-15">
        <div className="container mx-auto">
          <div className="grid grid-cols-12 pr-5 px-5">
            <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-3">
              <Link href={"#"}>
                <Image
                  src={"/assets/img/wil.png"}
                  alt="logo"
                  width={250}
                  height={100}
                />
              </Link>
              <p className="text-white text-[12px] font-semibold mt-3">
                Get 20% off for your first order by joining to our newsletter.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-3">
              <h2 className="text-white text-2xl underline text-start pl-2 mb-5">
                Shop
              </h2>
              <ul className="flex flex-col justify-end *:flex *:p-2 *:text-white *:transition-all *:hover:pl-3 *:hover:underline">
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3 xl:col-span-3">
              <h2 className="text-white text-2xl underline text-start pl-2 mb-5">
                Support
              </h2>
              <ul className="flex flex-col justify-end *:gap-10 *:flex *:p-2 *:text-white *:transition-all *:hover:pl-3 *:hover:underline">
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
                <li>
                  <Link href="#!">Homec</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
