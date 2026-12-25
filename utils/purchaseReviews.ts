import type { Order, Review } from '~/types/catalog'

export function isReviewablePurchase(order: Order, productId: string): boolean {
  return order.status !== 'cancelled' && order.purchasedProductIds?.includes(productId) === true
}

export function hasReviewForPurchase(reviews: Review[], orderId: string, productId: string): boolean {
  return reviews.some((review) => review.orderId === orderId && review.productId === productId)
}

export function nextReviewableOrder(orders: Order[], reviews: Review[], productId: string): Order | undefined {
  return [...orders]
    .filter((order) => isReviewablePurchase(order, productId))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .find((order) => !hasReviewForPurchase(reviews, order.id, productId))
}

export function reviewDocumentId(orderId: string, productId: string): string {
  return `${orderId}__${productId}`
}
