import assert from 'node:assert/strict'
import test from 'node:test'
import { accountStorageKey, createAccountStorage, normalizeDemoEmail, type AccountStorageDriver } from '../composables/useAccountStorage.ts'
import { useFormValidation } from '../composables/useFormValidation.ts'

function memoryStorage(initial: Record<string, string> = {}): AccountStorageDriver & { values: Map<string, string> } {
  const values = new Map(Object.entries(initial))
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) }
  }
}

test('demo emails normalize whitespace and casing before identity creation', () => {
  assert.equal(`demo:${normalizeDemoEmail('  Test1@Example.COM  ')}`, 'demo:test1@example.com')
  assert.equal(`demo:${normalizeDemoEmail('test2@example.com')}`, 'demo:test2@example.com')
})

test('cart, favorites, addresses, and orders stay isolated through account switches and reloads', () => {
  const driver = memoryStorage()
  const storage = createAccountStorage(driver)
  const accountA = 'demo:test1@example.com'
  const accountB = 'demo:test2@example.com'

  storage.write(accountA, 'favorites', ['product-a', 'product-b'])
  storage.write(accountA, 'cart', [{ productId: 'product-a', quantity: 2 }])
  storage.write(accountA, 'addresses', [{ id: 'address-a', userId: accountA }])
  storage.write(accountA, 'orders', [{ id: 'order-a', userId: accountA }])

  assert.deepEqual(storage.read(accountB, 'favorites', []), [])
  assert.deepEqual(storage.read(accountB, 'cart', []), [])
  assert.deepEqual(storage.read(accountB, 'addresses', []), [])
  assert.deepEqual(storage.read(accountB, 'orders', []), [])

  storage.write(accountB, 'favorites', ['product-c'])
  storage.write(accountB, 'cart', [{ productId: 'product-c', quantity: 1 }])
  storage.write(accountB, 'addresses', [{ id: 'address-b', userId: accountB }])
  storage.write(accountB, 'orders', [{ id: 'order-b', userId: accountB }])

  assert.deepEqual(storage.read(accountA, 'favorites', []), ['product-a', 'product-b'])
  assert.deepEqual(storage.read(accountA, 'cart', []), [{ productId: 'product-a', quantity: 2 }])
  assert.deepEqual(storage.read(accountA, 'addresses', []), [{ id: 'address-a', userId: accountA }])
  assert.deepEqual(storage.read(accountA, 'orders', []), [{ id: 'order-a', userId: accountA }])

  const reloaded = createAccountStorage(memoryStorage(Object.fromEntries(driver.values)))
  assert.deepEqual(reloaded.read(accountB, 'favorites', []), ['product-c'])
  assert.deepEqual(reloaded.read(accountB, 'cart', []), [{ productId: 'product-c', quantity: 1 }])
  assert.deepEqual(reloaded.read(accountB, 'addresses', []), [{ id: 'address-b', userId: accountB }])
  assert.deepEqual(reloaded.read(accountB, 'orders', []), [{ id: 'order-b', userId: accountB }])
})

test('legacy account-scoped keys remain readable without adopting shared legacy keys', () => {
  const userId = 'demo:test1@example.com'
  const oldOwnedKey = accountStorageKey(`account:${userId}`, 'addresses')
  const storage = createAccountStorage(memoryStorage({
    [oldOwnedKey]: JSON.stringify([{ id: 'kept-address', userId }]),
    'luna-favorites': JSON.stringify(['shared-old-favorite'])
  }))
  assert.deepEqual(storage.read(userId, 'addresses', []), [{ id: 'kept-address', userId }])
  assert.deepEqual(storage.read(userId, 'favorites', []), [])
})

test('Turkish postal codes accept exactly five digits and reject letters or other lengths', () => {
  const validation = useFormValidation()
  assert.equal(validation.validatePostalCode('34000'), undefined)
  assert.equal(validation.validatePostalCode('00100'), undefined)
  assert.equal(validation.validatePostalCode('34A00'), 'Posta kodu 5 rakamdan oluşmalı.')
  assert.equal(validation.validatePostalCode('3400'), 'Posta kodu 5 rakamdan oluşmalı.')
  assert.equal(validation.validatePostalCode('340000'), 'Posta kodu 5 rakamdan oluşmalı.')
})
