import React from "react";
import nav from "@/data/nav.json";
import products from "@/data/products.json";

export interface ProductsProps {
  sections: Array<any>;
}

const Products = ({}: ProductsProps) => <div></div>;

export const getStaticProps = {
  nav,
  sections: products,
};

export default Products;
