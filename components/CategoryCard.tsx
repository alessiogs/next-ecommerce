import React from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Category } from "@/types/products"
import { Button } from "./ui/button"
import Link from "next/link"

type CategoryCardProps = {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{category.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Discover our {category.slug} products!</p>
      </CardContent>
      <CardFooter className="flex justify-end">
        <CardAction>
          <Link
            href={`/products?category=${category.slug}`}
            className="cursor-pointer"
          >
            <Button variant="default">Let's go</Button>
          </Link>
        </CardAction>
      </CardFooter>
    </Card>
  )
}
