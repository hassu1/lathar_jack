import Image from "next/image";

export default function ProductDesign() {

  interface ProductCategory {
    id: number;
    productCategoryName: string;
    productCategoryImg: string;
  }

  const data: ProductCategory[] = [
    {
      id: 1,
      productCategoryName: 'RACER Jackets',
      productCategoryImg: '/assets/img/wilsonsnew1.png',
    },
    {
      id: 2,
      productCategoryName: 'RACER Jackets',
      productCategoryImg: '/assets/img/wilsonsnew1.png',
    },
    {
      id: 3,
      productCategoryName: 'RACER Jackets',
      productCategoryImg: '/assets/img/wilsonsnew1.png',
    },
  ];

  return (
    <section className="bg-white relative w-full pt-10 pb-10">
      <div className="container mx-auto max-w-[1180px]">
        <div className="grid grid-cols-12 justify-center items-center gap-4 p-5 sm:p-5 md:p-2 lg:p-2 xl:p-2">
          {data.map((item) => (
            <div key={item.id} className="col-span-12 sm:col-span-12 md:col-span-4 lg:col-span-4 xl:col-span-4 relative">
              <Image 
                src={item.productCategoryImg}   
                alt={item.productCategoryName}
                width={400}    
                height={400}            
                className="object-cover rounded-[15px] h-100 w-100 hover:cursor-pointer"
              />
              <h2 className="text-2xl font-semibold text-black mt-5 mb-2">{item.productCategoryName}</h2>
              <div className="flex justify-start gap-10 items-center">
              <button className="bg-amber-900 text-white font-bold text-[13px] p-2 mt-5 rounded-[5px]">Signature Deals</button>
              <button className="bg-amber-900 text-white font-bold text-[13px] p-2 mt-5 rounded-[5px]">Signature Deals</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
