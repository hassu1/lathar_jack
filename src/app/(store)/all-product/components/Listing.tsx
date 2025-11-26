"use client";

import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { products as allCars, Product } from "@components/lib/data";
import { slugify } from "@components/utils/slugify";
import Link from "next/link";

const ITEMS_PER_PAGE = 9;

export default function Listing() {
  const params = useParams();
  const rawBrandParam = params?.brand as string;
  const brandParam = slugify(rawBrandParam);

  const searchParams = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1");

  const [cars, setCars] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Track current images for all cars
  const [currentImages, setCurrentImages] = useState<Record<number, string>>(
    () => {
      const initial: Record<number, string> = {};
      allCars.forEach((car) => {
        initial[car.id] = car.image;
      });
      return initial;
    }
  );

  // Update image for a car
  const handleColorClick = (carId: number, img: string) => {
    setCurrentImages((prev) => ({ ...prev, [carId]: img }));
  };

  useEffect(() => {
    // Filter cars based on brand
    const filteredCars = allCars.filter((car) =>
      car.brand.some((b) => slugify(b) === brandParam)
    );

    // Pagination
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedCars = filteredCars.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );

    setCars(paginatedCars);
    setLoading(false);
  }, [brandParam, currentPage]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (cars.length === 0) {
    return <p className="text-center mt-10">No products found.</p>;
  }

  return (
    <section className="relative w-full p-10">
      <div className="container mx-auto max-w-[1160px]">
        <div className="grid grid-cols-12 gap-4">
          {cars.map((car) => (
            <div
              key={car.id}
              className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3"
            >
              <div className="relative h-80 overflow-hidden rounded-lg group">
                <Link href={`/product/${slugify(car.brand[0])}/${slugify(car.name)}`}>
                <Image
                  src={currentImages[car.id]} // use state from array/object
                  alt={car.name}
                  fill
                  className="object-cover transition-all duration-300"
                />
                <Image
                  src={car.images[1]}
                  alt={`${car.name} Hover`}
                  fill
                  className="object-cover opacity-0 group-hover:opacity-100 transition-all duration-300"
                />
                </Link>
              </div>

              <h3 className="text-lg font-semibold mt-2">{car.name}</h3>

              <div className="mt-1">
                {car.salePrice ? (
                  <>
                    <span className="text-red-600 font-bold text-lg">
                      ${car.salePrice}
                    </span>
                    <span className="line-through text-gray-500 ml-2">
                      ${car.price}
                    </span>
                  </>
                ) : (
                  <span className="text-gray-800 font-semibold">
                    ${car.price}
                  </span>
                )}
              </div>

              <div className="flex gap-2 mt-2">
                {car.colors.map((color, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-4 rounded-full border cursor-pointer"
                    style={{ background: color.value }}
                    onClick={() => handleColorClick(car.id, color.img)}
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
