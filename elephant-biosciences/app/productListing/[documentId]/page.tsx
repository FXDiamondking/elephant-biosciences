import { api } from "lib/api";
import { Product } from "app/types/product";
import HeroProduct from "components/products/HeroProduct";
import ProductTabs from "components/products/ProductTabs";

interface Props {
  params: { documentId: string };
}

async function getProduct(documentId: string): Promise<Product> {
  const res = await api.get(`/api/products/${documentId}?populate=*`);
  return res.data.data;
}

export default async function Page({ params }: Props) {
  const product = await getProduct(params.documentId);

  return (
    <section className="relative w-full min-h-screen bg-[#dedada] overflow-hidden">
      <HeroProduct product={product} />
      <ProductTabs product={product} />
    </section>
  );
}


