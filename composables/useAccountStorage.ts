export interface AccountStorage {
  read<T>(userId: string, area: string, fallback: T): T
  write<T>(userId: string, area: string, value: T): void
}

export interface AccountStorageDriver {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

export function normalizeDemoEmail(email: string): string {
  return email.trim().toLocaleLowerCase('en-US')
}

export function accountStorageKey(userId: string, area: string): string {
  return `luna:user:${encodeURIComponent(userId || 'guest')}:${area}`
}

export function createAccountStorage(driver: AccountStorageDriver): AccountStorage {
  return {
    read<T>(userId: string, area: string, fallback: T): T {
      const key = accountStorageKey(userId, area)
      const legacyKey = accountStorageKey(userId ? `account:${userId}` : 'guest', area)
      for (const candidate of [key, legacyKey]) {
        try {
          const raw = driver.getItem(candidate)
          if (raw !== null) {
            const value: unknown = JSON.parse(raw)
            return value === null ? fallback : value as T
          }
        } catch { return fallback }
      }
      return fallback
    },
    write<T>(userId: string, area: string, value: T): void {
      driver.setItem(accountStorageKey(userId, area), JSON.stringify(value))
    }
  }
}

export function readAccountData<T>(userId: string, area: string, fallback: T): T {
  if (!import.meta.client) return fallback
  return createAccountStorage(localStorage).read(userId, area, fallback)
}

export function writeAccountData<T>(userId: string, area: string, value: T): void {
  if (import.meta.client) createAccountStorage(localStorage).write(userId, area, value)
}

