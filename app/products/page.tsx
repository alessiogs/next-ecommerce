import ProductCard from "@/components/ProductCard"
import { Pagination, Product } from "@/types/products"

type ProductsPageProps = {
  searchParams: Promise<{ category: string }>
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const category = (await searchParams).category
  const data = await fetch(
    `https://dummyjson.com/products?category=${category}`
  )
  const productsPagination: { products: Product[] } & Pagination =
    await data.json()
  const products = productsPagination.products
  return (
    <div>
      <h1>
        <span className="capitalize">{category} products</span>
      </h1>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  )
}
