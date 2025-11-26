// app/vehicle/[brand]/[model]/page.tsx
"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { products, Product } from "@components/lib/data";
import { slugify } from "@components/utils/slugify";
import { useState } from "react";

export default function Detal() {
     const [isOpen, setIsOpen] = useState(false);
  const params = useParams();
  const brandParam = params.brand;
  const modelParam = params.model;

  

  // Find product by brand and model
  const product: Product | undefined = products.find(
    (p) =>
      p.brand.some((b) => slugify(b) === brandParam) &&
      slugify(p.name) === modelParam
  );

   const [mainImage, setMainImage] = useState<string>(
    product?.images?.[0] || "/assets/img/fallback.png"
  );

  if (!product) {
    return <p className="text-center mt-10">Product not found!</p>;
  }

  return (
    <section className=" p-4">
        <div className="container mx-auto max-w-[1160px] ">
            <div className="grid grid-cols-12 justify-center p-5">
                      {/* Left side: images */}
          <div className="col-span-12 md:col-span-7 flex flex-col gap-4">
            {/* Main Image */}
       
              <Image
                src={mainImage}
                alt={product.name}
                width={480}
                height={400}
                className="h-full w-[89%] rounded-[10px]"
                style={{ objectFit: "cover" }}
              />
        

            {/* Thumbnails */}
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`w-20 h-20 border rounded-md overflow-hidden cursor-pointer transition-all ${
                    mainImage === img ? "ring-2 ring-black" : ""
                  }`}
                  onClick={() => setMainImage(img)}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    width={100}
                    height={100}
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
                    <div className="col-span-12 sm:col-span-12 md:col-span-5 lg:col-span-5 xl:col-span-5">
                        
                        <div className="flex flex-col gap-3">
                        <h1 className="text-3xl font-boldtext-black">{product.name}</h1>

                        <h6 className="font-semibold text-[10px]">WILSONS LEATHER</h6>

                        <label htmlFor="Comp Value" className="text-[15px]">Comp Value <span className="text-black font-semibold text-[12px]"> ${product.price}</span></label>

                        <h2 className="text-red-600 text-[16px] font-bold">${product.salePrice} (10% off)</h2>

                      <div className="flex gap-1 text-xl">
                        {/* Filled black stars */}
                        <span className="text-black">★</span>
                        <span className="text-black">★</span>
                        <span className="text-black">★</span>

                        {/* White stars with black outline */}
                        <span className="text-white" style={{ WebkitTextStroke: "1px black" }}>★</span>
                        <span className="text-white" style={{ WebkitTextStroke: "1px black" }}>★</span>
                      </div>

                      <h3 className="text-dark font-bold text-[15px]">50% Off With Code: BFCM</h3>

                       <h2 className="text-sm font-semibold">Colors:</h2>
                        <div className="flex gap-2">
                            {product.colors.map((color) => (
                            <div
                                key={color.name}
                                className="w-6 h-6 rounded-full border"
                                style={{ backgroundColor: color.value }}
                            ></div>
                            ))}
                        </div>

                       <div className="flex justify-between">
                         <h2 className="text-sm font-semibold">Sizes:</h2>
                         <button className="text-sm font-bold underline">Size Chart</button>
                       </div>
                       <div className="flex gap-2 flex-wrap">
                        <ul className="flex gap-2 flex-wrap">
                            {product.sizes.map((size) => (
                            <li
                                key={size.name}
                                className="px-3 py-1 border rounded-md cursor-pointer hover:bg-black hover:text-white transition-colors"
                            >
                                {size.name}
                            </li>
                            ))}
                        </ul>
                        </div>

                        <div className="w-full max-w-md border rounded-md overflow-hidden">
                        <button
                            className="w-full text-left px-4 py-3 flex justify-between items-center font-semibold bg-gray-100 text-sm underline"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            Features & Specifications
                            <span>{isOpen ? "−" : "+"}</span>
                        </button>

                        {isOpen && (
                            <div className="px-4 py-2 bg-white">
                            You can return any item within 30 days of purchase.
                            </div>
                        )}
                        </div>


                        </div>
                    </div>
            </div>
        </div>
      {/* <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <div className="flex flex-wrap gap-8">
        <div className="w-full md:w-1/2 relative h-96">
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{ objectFit: "cover" }}
          />
          
        </div>

        <div className="w-full md:w-1/2">
          <h2 className="text-xl font-semibold mb-2">Price:</h2>
          {product.salePrice ? (
            <p>
              <span className="text-red-600 font-bold text-lg">
                ${product.salePrice}
              </span>{" "}
              <span className="line-through text-gray-500 ml-2">
                ${product.price}
              </span>
            </p>
          ) : (
            <p className="text-gray-800 font-semibold">${product.price}</p>
          )}

          <h2 className="text-xl font-semibold mt-4 mb-2">Colors:</h2>
          <div className="flex gap-2">
            {product.colors.map((color) => (
              <div
                key={color.name}
                className="w-6 h-6 rounded-full border"
                style={{ backgroundColor: color.value }}
              ></div>
            ))}
          </div>

          <h2 className="text-xl font-semibold mt-4 mb-2">Type:</h2>
          <p>{product.type}</p>
        </div>
      </div> */}
    </section>
  );
}
