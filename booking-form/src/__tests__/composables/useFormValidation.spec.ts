import { describe, it, expect, beforeEach } from 'vitest'
import { useFormValidation } from '@/composables/useFormValidation'
import type { BookingDay } from '@/types/form'

describe('useFormValidation', () => {
  let validation: ReturnType<typeof useFormValidation>

  beforeEach(() => {
    validation = useFormValidation()
  })

  describe('validateField', () => {
    it('should pass validation when all rules are satisfied', () => {
      const rules = [
        { validator: (v: string) => v.length > 0, message: 'Required' },
        { validator: (v: string) => v.length >= 3, message: 'Min 3 chars' }
      ]
      
      const result = validation.validateField('name', 'John', rules)
      
      expect(result).toBe(true)
      expect(validation.getError('name')).toBe('')
    })

    it('should fail validation on first failed rule', () => {
      const rules = [
        { validator: (v: string) => v.length > 0, message: 'Required' },
        { validator: (v: string) => v.length >= 3, message: 'Min 3 chars' }
      ]
      
      const result = validation.validateField('name', 'Jo', rules)
      
      expect(result).toBe(false)
      expect(validation.getError('name')).toBe('Min 3 chars')
    })

    it('should clear error when validation passes', () => {
      const rules = [{ validator: (v: string) => v.length > 0, message: 'Required' }]
      
      // First fail
      validation.validateField('name', '', rules)
      expect(validation.getError('name')).toBe('Required')
      
      // Then pass
      validation.validateField('name', 'John', rules)
      expect(validation.getError('name')).toBe('')
    })
  })

  describe('validateFields', () => {
    it('should validate multiple fields and return true when all pass', () => {
      const fields = {
        name: { value: 'John', rules: [{ validator: (v: string) => v.length > 0, message: 'Required' }] },
        email: { value: 'john@test.com', rules: [{ validator: (v: string) => v.includes('@'), message: 'Invalid' }] }
      }
      
      const result = validation.validateFields(fields)
      
      expect(result).toBe(true)
      expect(validation.getError('name')).toBe('')
      expect(validation.getError('email')).toBe('')
    })

    it('should return false when any field fails', () => {
      const fields = {
        name: { value: '', rules: [{ validator: (v: string) => v.length > 0, message: 'Required' }] },
        email: { value: 'invalid', rules: [{ validator: (v: string) => v.includes('@'), message: 'Invalid' }] }
      }
      
      const result = validation.validateFields(fields)
      
      expect(result).toBe(false)
      expect(validation.getError('name')).toBe('Required')
      expect(validation.getError('email')).toBe('Invalid')
    })
  })

  describe('clearError', () => {
    it('should remove error for specified field', () => {
      const rules = [{ validator: (v: string) => v.length > 0, message: 'Required' }]
      validation.validateField('name', '', rules)
      
      expect(validation.getError('name')).toBe('Required')
      
      validation.clearError('name')
      expect(validation.getError('name')).toBe('')
    })
  })

  describe('clearAllErrors', () => {
    it('should clear all errors', () => {
      const rules = [{ validator: (v: string) => v.length > 0, message: 'Required' }]
      validation.validateField('name', '', rules)
      validation.validateField('email', '', rules)
      
      expect(validation.getError('name')).toBe('Required')
      expect(validation.getError('email')).toBe('Required')
      expect(validation.hasErrors.value).toBe(true)
      
      validation.clearAllErrors()
      expect(validation.getError('name')).toBe('')
      expect(validation.getError('email')).toBe('')
      expect(validation.hasErrors.value).toBe(false)
    })
  })

  describe('getError', () => {
    it('should return error message for field', () => {
      const rules = [{ validator: (v: string) => v.length > 0, message: 'Required' }]
      validation.validateField('name', '', rules)
      
      expect(validation.getError('name')).toBe('Required')
    })

    it('should return empty string when no error', () => {
      expect(validation.getError('nonexistent')).toBe('')
    })
  })

  describe('checkTimeOverlap', () => {
    it('should detect overlap between bookings on same date', () => {
      const bookings: BookingDay[] = [
        { id: '1', date: '2024-01-01', startTime: '09:00', endTime: '11:00' },
        { id: '2', date: '2024-01-01', startTime: '10:00', endTime: '12:00' }
      ]
      
      const result = validation.checkTimeOverlap(bookings)
      
      expect(Object.keys(result)).toHaveLength(2)
      expect(result.booking_0).toBeDefined()
      expect(result.booking_1).toBeDefined()
    })

    it('should not detect overlap for bookings on different dates', () => {
      const bookings: BookingDay[] = [
        { id: '1', date: '2024-01-01', startTime: '09:00', endTime: '11:00' },
        { id: '2', date: '2024-01-02', startTime: '10:00', endTime: '12:00' }
      ]
      
      const result = validation.checkTimeOverlap(bookings)
      
      expect(result).toEqual({})
    })

    it('should not detect overlap when times are adjacent', () => {
      const bookings: BookingDay[] = [
        { id: '1', date: '2024-01-01', startTime: '09:00', endTime: '11:00' },
        { id: '2', date: '2024-01-01', startTime: '11:00', endTime: '13:00' }
      ]
      
      const result = validation.checkTimeOverlap(bookings)
      
      expect(result).toEqual({})
    })

    it('should skip bookings with missing fields', () => {
      const bookings: BookingDay[] = [
        { id: '1', date: '', startTime: '', endTime: '' }, // Missing all
        { id: '2', date: '2024-01-01', startTime: '09:00', endTime: '11:00' }
      ]
      
      const result = validation.checkTimeOverlap(bookings)
      
      expect(result).toEqual({})
    })

    it('should handle multiple overlapping bookings', () => {
      const bookings: BookingDay[] = [
        { id: '1', date: '2024-01-01', startTime: '09:00', endTime: '12:00' },
        { id: '2', date: '2024-01-01', startTime: '10:00', endTime: '13:00' },
        { id: '3', date: '2024-01-01', startTime: '11:00', endTime: '14:00' }
      ]
      
      const result = validation.checkTimeOverlap(bookings)
      
      expect(Object.keys(result)).toHaveLength(3)
    })
  })
})
