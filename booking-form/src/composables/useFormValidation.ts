import { ref, computed } from 'vue'
import type { ValidationRule, ValidationErrors, BookingDay } from '@/types/form'

export function useFormValidation() {
  const errors = ref<ValidationErrors>({})

  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  const validateField = (field: string, value: any, rules: ValidationRule[]): boolean => {
    for (const rule of rules) {
      if (!rule.validator(value)) {
        errors.value[field] = rule.message
        return false
      }
    }
    delete errors.value[field]
    return true
  }

  const validateFields = (fields: Record<string, { value: any; rules: ValidationRule[] }>): boolean => {
    let isValid = true
    for (const [field, config] of Object.entries(fields)) {
      if (!validateField(field, config.value, config.rules)) {
        isValid = false
      }
    }
    return isValid
  }

  const clearError = (field: string) => {
    delete errors.value[field]
  }

  const clearAllErrors = () => {
    errors.value = {}
  }

  const getError = (field: string): string => errors.value[field] || ''

  const checkTimeOverlap = (bookings: BookingDay[]): Record<string, string> => {
    const overlapErrors: Record<string, string> = {}

    for (let i = 0; i < bookings.length; i++) {
      const current = bookings[i]
      if (!current?.date || !current?.startTime || !current?.endTime) continue

      for (let j = i + 1; j < bookings.length; j++) {
        const other = bookings[j]
        if (!other?.date || !other?.startTime || !other?.endTime) continue

        if (current.date === other.date) {
          const currentStart = current.startTime.replace(':', '')
          const currentEnd = current.endTime.replace(':', '')
          const otherStart = other.startTime.replace(':', '')
          const otherEnd = other.endTime.replace(':', '')

          const hasOverlap = currentStart < otherEnd && otherStart < currentEnd

          if (hasOverlap) {
            overlapErrors[`booking_${i}`] = '時間與其他時段重疊'
            overlapErrors[`booking_${j}`] = '時間與其他時段重疊'
          }
        }
      }
    }

    return overlapErrors
  }

  return {
    errors,
    hasErrors,
    validateField,
    validateFields,
    clearError,
    clearAllErrors,
    getError,
    checkTimeOverlap
  }
}
