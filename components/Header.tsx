import { ShoppingCart } from "lucide-react"
import Link from "next/link"
import React from "react"

export default function Header() {
  return (
    <header className="flex justify-between items-center text-2xl font-bold p-4 shadow mb-8">
      <Link href="/">Shop</Link>
      <ShoppingCart />
    </header>
  )
}
