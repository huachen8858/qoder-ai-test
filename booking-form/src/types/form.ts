export interface BookingDay {
  id: string
  date: string
  startTime: string
  endTime: string
}

export interface FormData {
  name: string
  email: string
  phone: string
  bookings: BookingDay[]
}

export interface ValidationRule {
  validator: (value: any) => boolean
  message: string
}

export interface FieldValidation {
  field: string
  rules: ValidationRule[]
}

export type ValidationErrors = Record<string, string>
