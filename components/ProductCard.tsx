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
import { Product } from "@/types/products"
import { Button } from "./ui/button"

type ProductCardProps = {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{product.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <p>{product.price}</p>
        <CardAction>
          <Button className="cursor-pointer">Add to cart</Button>
        </CardAction>
      </CardFooter>
    </Card>
  )
}
