export type Product = {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  tags: string[]
  brand: string
  sku: string
  weight: number
  dimensions: Dimensions
  warrantyInformation: string
  shippingInformation: string
  availabilityStatus: string
  reviews: Review[]
  returnPolicy: string
  minimumOrderQuantity: number
  meta: Meta
  thumbnail: string
  images: string[]
}

export type Pagination = {
  total: number
  skip: number
  limit: number
}

type Dimensions = {
  height: number
  width: number
  depth: number
}

type Review = {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

type Meta = {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

type Cart = {
  products: CartItem
  totalItems: number
  totalPrice: number
}

type CartItem = {
  product: Product
  quantity: number
}

export type Category = {
  name: string
  slug: string
  url: string
}
