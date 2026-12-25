import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { useFormValidation } from '../composables/useFormValidation.ts'

const validation = useFormValidation()

describe('form validation', () => {
  it('accepts a trimmed email and rejects malformed addresses', () => {
    assert.equal(validation.validateEmail(' student@example.com '), undefined)
    assert.ok(validation.validateEmail('student@invalid'))
    assert.ok(validation.validateEmail('student example.com'))
  })

  it('requires an eight-character password and matching confirmation', () => {
    assert.ok(validation.validatePassword('short'))
    assert.equal(validation.validatePassword('long-enough'), undefined)
    assert.ok(validation.validatePassword('long-enough', 'different'))
  })

  it('checks required fields and address length after trimming', () => {
    assert.ok(validation.validateRequired(' ', 'Name'))
    assert.equal(validation.validateRequired(' Luna ', 'Name'), undefined)
    assert.ok(validation.validateAddress(' kısa '))
    assert.equal(validation.validateAddress('  Bağdat Caddesi  '), undefined)
  })

  it('accepts only five-digit Turkish postal codes', () => {
    for (const code of ['00000', '34000', '06540']) assert.equal(validation.validatePostalCode(code), undefined)
    for (const code of ['3400', '340000', '34A00', '34 00', '']) assert.ok(validation.validatePostalCode(code))
  })
})
