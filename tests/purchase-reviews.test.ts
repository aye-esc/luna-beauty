import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { Order, Review } from '../types/catalog.ts'
import { hasReviewForPurchase, isReviewablePurchase, nextReviewableOrder, reviewDocumentId } from '../utils/purchaseReviews.ts'

function order(id: string, status: Order['status'], purchasedProductIds?: string[]): Order {
  return {
    id,
    userId: 'user-a',
    items: [],
    purchasedProductIds,
    subtotal: 100,
    address: { id: 'address-a', userId: 'user-a', fullName: 'Test User', phone: '5555555555', city: 'Ankara', district: 'Çankaya', line: 'Test adresi', postalCode: '06540' },
    status,
    createdAt: id
  }
}

describe('purchase-gated reviews', () => {
  it('requires a non-cancelled order containing the product id', () => {
    assert.equal(isReviewablePurchase(order('order-a', 'created', ['product-a']), 'product-a'), true)
    assert.equal(isReviewablePurchase(order('order-b', 'delivered', ['product-a']), 'product-b'), false)
    assert.equal(isReviewablePurchase(order('order-c', 'cancelled', ['product-a']), 'product-a'), false)
    assert.equal(isReviewablePurchase(order('legacy-order', 'delivered'), 'product-a'), false)
  })

  it('selects the newest eligible order without a matching review', () => {
    const orders = [order('2024-01', 'delivered', ['product-a']), order('2025-01', 'created', ['product-a'])]
    const reviews: Review[] = [{ id: 'review', userId: 'user-a', productId: 'product-a', orderId: '2025-01', rating: 5, title: 'Good', body: 'Good product', createdAt: '2025-01' }]
    assert.equal(nextReviewableOrder(orders, reviews, 'product-a')?.id, '2024-01')
    assert.equal(nextReviewableOrder(orders, reviews, 'product-b'), undefined)
  })

  it('uses one deterministic review id per order and product', () => {
    assert.equal(reviewDocumentId('order-a', 'product-a'), 'order-a__product-a')
    assert.equal(hasReviewForPurchase([{ id: 'review', userId: 'user-a', productId: 'product-a', orderId: 'order-a', rating: 5, title: 'Good', body: 'Good product', createdAt: 'now' }], 'order-a', 'product-a'), true)
  })
})
