"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Variation {
  color: string;
  image: string;
}

interface Product {
  id: number;
  title: string;
  url: string;
  mainImg: string;
  hoverImg?: string;
  variations: Variation[];
  salePrice?: number;
  regularPrice: number;
}

const products: Product[] = [
  {
    id: 1,
    title: "RACER Jacket",
    url: "/product/1",
    mainImg: "/assets/img/p1.png",
    hoverImg: "/assets/img/p2.png",
    regularPrice: 199,
    salePrice: 149,
    variations: [
      { color: "black", image: "/assets/img/p3.png" },
      { color: "brown", image: "/assets/img/p4.png" },
    ],
  },
  {
    id: 2,
    title: "Leather Jacket",
    url: "/product/2",
    mainImg: "/assets/img/p1.png",
    hoverImg: "/assets/img/p2.png",
    regularPrice: 249,
    salePrice: 199,
     variations: [
      { color: "black", image: "/assets/img/p3.png" },
      { color: "brown", image: "/assets/img/p4.png" },
    ],
  },
   {
    id: 3,
    title: "Leather Jacket",
    url: "/product/2",
    mainImg: "/assets/img/p3.png",
    hoverImg: "/assets/img/p4.png",
    regularPrice: 249,
    salePrice: 199,
     variations: [
      { color: "black", image: "/assets/img/p3.png" },
      { color: "brown", image: "/assets/img/p4.png" },
    ],
  },
];

export default function BestSeller() {
  return (
    <section className="container mx-auto max-w-[1150px]">
        <h2 className="text-black font-semibold text-3xl mt-8 mb-8 text-center">Best Seller</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={false}
        pagination={{ clickable: false }}
        autoplay={{ delay: 2500 }}
        loop={true}
        spaceBetween={20}
        breakpoints={{
          1280: { slidesPerView: 4 },
          992: { slidesPerView: 3 },
          600: { slidesPerView: 2.25 },
          0: { slidesPerView: 2.25 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [currentImage, setCurrentImage] = useState(product.mainImg);

  return (
    <div className="single-product-slide p-2">
      <div className="relative h-64 overflow-hidden rounded-lg group">
        
        {/* Main Image */}
        <Image
          src={currentImage}
          alt={product.title}
          fill
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 768px) 100vw, 25vw"
        />

        {/* Hover Image */}
        {product.hoverImg && (
          <Image
            src={product.hoverImg}
            alt="Hover"
            fill
            className="object-cover opacity-0 group-hover:opacity-100 transition-all duration-300"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        )}
      </div>

      <h3 className="text-lg font-semibold mt-2">{product.title}</h3>

    {/* Color Dots */}
      {product.variations.length > 0 && (
        <div className="flex gap-2 mt-2">
          {product.variations.map((v, idx) => (
            <span
              key={idx}
              className="w-4 h-4 rounded-full cursor-pointer border"
              style={{ background: v.color }}
              onClick={() => setCurrentImage(v.image)}
            ></span>
          ))}
        </div>
      )}

      {/* Prices */}
      <div className="product-prices mt-1">
        {product.salePrice ? (
          <>
            <span className="text-red-600 font-bold text-lg">
              ${product.salePrice}
            </span>
            <span className="line-through text-gray-500 ml-2">
              ${product.regularPrice}
            </span>
          </>
        ) : (
          <span className="text-gray-800 font-semibold">
            ${product.regularPrice}
          </span>
        )}
      </div>

  
    </div>
  );
}
