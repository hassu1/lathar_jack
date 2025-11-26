export interface Product {
  id: number;
  brand: string[];
  name: string;
  price: number;
  salePrice: number;
  image: string;
  images: string[]; 
  colors:ColorOption[];
  sizes:Size[];
  type: string;

}

export interface ColorOption {
  name: string;
  value: string;
  img: string;
}

export interface Size{
    name:string;
    value: string;
}

export const products: Product[] = [
   {
    id: 1,
   brand: ["men", "new-arrivals"],
    name: "Barrett Leather Denim Bomber Jacket",
    price: 800,
    salePrice: 400,
    image: "/assets/img/p4.png",
    images: [
    "/assets/img/p4.png", // main image
    "/assets/img/p5.png", // hover image 1
    "/assets/img/p6.png", // hover image 2
    "/assets/img/p7.png"  // etc
    ],
    colors: [
      { name: "red", value: "#ff0000", img: "/assets/img/p3.png" },
      { name: "black", value: "#000000" , img: "/assets/img/p2.png" },
    ],
    sizes:[
           { name: "XS", value: "Extra Small",},
           { name: "S", value: "Small",},
           { name: "M", value: "Medium",},
           { name: "L", value: "Large",},
           { name: "XL", value: "Extra Large",},
           { name: "XXL", value: "Extra Extra Large",},
    ],
    type: "jacket",
  },
  {
    id: 2,
    brand: ["women", "new-arrivals"],
    name: "Everleigh Faux Fur Lined Bomber Jacket",
    price: 800,
    salePrice: 400,
    image: "/assets/img/p1.png",
    images: [
    "/assets/img/p4.png", // main image
    "/assets/img/p5.png", // hover image 1
    "/assets/img/p6.png", // hover image 2
    "/assets/img/p7.png"  // etc
    ],
    colors: [
    { name: "red", value: "#ff0000", img: "/assets/img/p3.png" },
      { name: "black", value: "#000000" , img: "/assets/img/p4.png" },
    ],
     sizes:[
           { name: "XS", value: "Extra Small",},
           { name: "S", value: "Small",},
           { name: "M", value: "Medium",},
           { name: "L", value: "Large",},
           { name: "XL", value: "Extra Large",},
           { name: "XXL", value: "Extra Extra Large",},
    ],
    type: "jacket",
  },
];

