"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { products as allProducts, Product } from "@components/lib/data";

const ITEMS_PER_PAGE = 9;

export default function AllListing() {
  const searchParams = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Track current images for all products
  const [currentImages, setCurrentImages] = useState<Record<number, string>>(
    () => {
      const initial: Record<number, string> = {};
      allProducts.forEach((product) => {
        initial[product.id] = product.image;
      });
      return initial;
    }
  );

  // Update image for a product
  const handleColorClick = (productId: number, img: string) => {
    setCurrentImages((prev) => ({ ...prev, [productId]: img }));
  };

  useEffect(() => {
    // Pagination
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedProducts = allProducts.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

    setProducts(paginatedProducts);
    setLoading(false);
  }, [currentPage]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (products.length === 0) {
    return <p className="text-center mt-10">No products found.</p>;
  }

  return (
    <section className="relative w-full p-10">
      <div className="container mx-auto max-w-[1160px]">
        <div className="grid grid-cols-12 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3"
            >
              <div className="relative h-80 overflow-hidden rounded-lg group">
                <Image
                  src={currentImages[product.id]} // use state from array/object
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-300"
                />
                <Image
                  src={product.images[1]}
                  alt={`${product.name} Hover`}
                  fill
                  className="object-cover opacity-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>

              <h3 className="text-lg font-semibold mt-2">{product.name}</h3>

              <div className="mt-1">
                {product.salePrice ? (
                  <>
                    <span className="text-red-600 font-bold text-lg">
                      ${product.salePrice}
                    </span>
                    <span className="line-through text-gray-500 ml-2">
                      ${product.price}
                    </span>
                  </>
                ) : (
                  <span className="text-gray-800 font-semibold">
                    ${product.price}
                  </span>
                )}
              </div>

              <div className="flex gap-2 mt-2">
                {product.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-4 rounded-full border cursor-pointer"
                    style={{ background: color.value }}
                    onClick={() => handleColorClick(product.id, color.img)}
                  ></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
