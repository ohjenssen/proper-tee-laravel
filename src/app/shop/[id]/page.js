import { notFound } from "next/navigation";
import SingleView from "../../components/SingleView/SingleView";

export default async function ProductPage({ params }) {
  // I Next.js 15 må params awaites
  const { id } = await params; 
  const url = `http://127.0.0.1:8000/api/products/${id}`;
  const response = await fetch(url);
  const product = await response.json();

  if (!product) {
    notFound();
  }

  return <SingleView product={product} />;
}