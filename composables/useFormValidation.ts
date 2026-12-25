export function useFormValidation() {
  function validateEmail(email: string): string | undefined { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : 'Geçerli bir e-posta adresi girin.' }
  function validatePassword(password: string, confirm?: string): string | undefined {
    if (password.length < 8) return 'Şifre en az 8 karakter olmalı.'
    if (confirm !== undefined && password !== confirm) return 'Şifreler eşleşmiyor.'
    return undefined
  }
  function validateRequired(value: string, field: string, min = 2): string | undefined { return value.trim().length >= min ? undefined : `${field} en az ${min} karakter olmalı.` }
  function validateAddress(value: string): string | undefined { return validateRequired(value, 'Adres', 8) }
  function validatePostalCode(value: string): string | undefined {
    return /^[0-9]{5}$/.test(value.trim()) ? undefined : 'Posta kodu 5 rakamdan oluşmalı.'
  }
  return { validateEmail, validatePassword, validateRequired, validateAddress, validatePostalCode }
}
