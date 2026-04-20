export const formatPrice = (
  price: number,
  locale: string = "fr-FR",
  currency: string = "EUR"
): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(price)
}