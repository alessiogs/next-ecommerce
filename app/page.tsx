import CategoryCard from "@/components/CategoryCard"
import { Category } from "@/types/products"
import Image from "next/image"

export default async function Home() {
  const data = await fetch("https://dummyjson.com/products/categories")
  const categories: Category[] = await data.json()
  return (
    <main>
      <h1>We have many categories!</h1>
      <section className="grid grid-cols-2 gap-8">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </section>
    </main>
  )
}
