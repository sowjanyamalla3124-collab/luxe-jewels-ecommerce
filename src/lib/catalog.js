export const FREE_SHIPPING_AT = 2999
export const SHIPPING_FEE = 149

export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`
}

export function sellingPrice(product) {
  const price = Number(product.price)
  const sale = Number(product.discountPrice)
  if (sale > 0 && sale < price) return sale
  return price
}

export function shippingFor(subtotal) {
  if (subtotal <= 0) return 0
  return subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE
}
