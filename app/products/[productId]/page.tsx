type ProductDetailsPageProps = {
  params: Promise<{ productId: number }>
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const product = (await params).productId
  return <div>{product}</div>
}
