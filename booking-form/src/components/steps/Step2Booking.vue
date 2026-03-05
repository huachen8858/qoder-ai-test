<script setup lang="ts">
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import LabelDatepicker from '@/components/form/LabelDatepicker.vue'
import LabelTimepicker from '@/components/form/LabelTimepicker.vue'
import { useFormValidation } from '@/composables/useFormValidation'
import type { BookingDay, ValidationRule } from '@/types/form'

const { t } = useI18n()

interface Props {
  bookings: BookingDay[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:bookings', value: BookingDay[]): void
  (e: 'validate', isValid: boolean): void
}>()

const bookings = reactive<BookingDay[]>(props.bookings.length > 0 
  ? JSON.parse(JSON.stringify(props.bookings)) 
  : [createEmptyBooking()]
)

function createEmptyBooking(): BookingDay {
  return {
    id: generateId(),
    date: '',
    startTime: '',
    endTime: ''
  }
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

watch(bookings, (newValue) => {
  emit('update:bookings', JSON.parse(JSON.stringify(newValue)))
}, { deep: true })

const { errors, validateField, getError, clearError, checkTimeOverlap } = useFormValidation()

const dateRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.dateRequired') }
]

const startTimeRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.startTimeRequired') }
]

const endTimeRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.endTimeRequired') }
]

const validateTimeOrder = (booking: BookingDay, index: number): boolean => {
  if (booking.startTime && booking.endTime) {
    const start = booking.startTime.replace(':', '')
    const end = booking.endTime.replace(':', '')
    if (start >= end) {
      errors.value[`booking_${index}_endTime`] = t('validation.timeOrder')
      return false
    }
  }
  return true
}

const addBooking = () => {
  bookings.push(createEmptyBooking())
}

const removeBooking = (index: number) => {
  if (bookings.length > 1) {
    bookings.splice(index, 1)
    clearError(`booking_${index}`)
    clearError(`booking_${index}_date`)
    clearError(`booking_${index}_startTime`)
    clearError(`booking_${index}_endTime`)
  }
}

const validateBookingField = (index: number, field: keyof BookingDay, value: string) => {
  const fieldName = `booking_${index}_${field}`
  let rules: ValidationRule[] = []
  
  switch (field) {
    case 'date':
      rules = dateRules()
      break
    case 'startTime':
      rules = startTimeRules()
      break
    case 'endTime':
      rules = endTimeRules()
      break
  }
  
  validateField(fieldName, value, rules)
  
  if (field === 'startTime' || field === 'endTime') {
    const booking = bookings[index]
    if (booking) {
      validateTimeOrder(booking, index)
    }
  }
}

const validateStep = (): boolean => {
  let isValid = true
  
  bookings.forEach((booking, index) => {
    if (!validateField(`booking_${index}_date`, booking.date, dateRules())) isValid = false
    if (!validateField(`booking_${index}_startTime`, booking.startTime, startTimeRules())) isValid = false
    if (!validateField(`booking_${index}_endTime`, booking.endTime, endTimeRules())) isValid = false
    if (!validateTimeOrder(booking, index)) isValid = false
  })
  
  const overlapErrors = checkTimeOverlap(bookings)
  Object.entries(overlapErrors).forEach(([key, message]) => {
    errors.value[key] = t('validation.timeOverlap', { n: message })
    isValid = false
  })
  
  emit('validate', isValid)
  return isValid
}

defineExpose({ validateStep })
</script>

<template>
  <div class="step2">
    <h2 class="step2__title">{{ t('step2.title') }}</h2>
    <div class="step2__bookings">
      <div
        v-for="(booking, index) in bookings"
        :key="booking.id"
        class="step2__booking-item"
      >
        <div class="step2__booking-header">
          <span class="step2__booking-number">{{ t('step2.slot') }} {{ index + 1 }}</span>
          <button
            v-if="bookings.length > 1"
            type="button"
            class="step2__remove-btn"
            @click="removeBooking(index)"
          >
            {{ t('step2.remove') }}
          </button>
        </div>
        <span v-if="getError(`booking_${index}`)" class="step2__overlap-error">
          {{ getError(`booking_${index}`) }}
        </span>
        <div class="step2__booking-fields">
          <LabelDatepicker
            v-model="booking.date"
            :label="t('step2.date')"
            :error="getError(`booking_${index}_date`)"
            :required="true"
            @change="validateBookingField(index, 'date', booking.date)"
            @blur="validateBookingField(index, 'date', booking.date)"
          />
          <div class="step2__time-row">
            <LabelTimepicker
              v-model="booking.startTime"
              :label="t('step2.startTime')"
              :error="getError(`booking_${index}_startTime`)"
              :required="true"
              @change="validateBookingField(index, 'startTime', booking.startTime)"
              @blur="validateBookingField(index, 'startTime', booking.startTime)"
            />
            <LabelTimepicker
              v-model="booking.endTime"
              :label="t('step2.endTime')"
              :error="getError(`booking_${index}_endTime`)"
              :required="true"
              @change="validateBookingField(index, 'endTime', booking.endTime)"
              @blur="validateBookingField(index, 'endTime', booking.endTime)"
            />
          </div>
        </div>
      </div>
    </div>
    <button type="button" class="step2__add-btn" @click="addBooking">
      {{ t('step2.add') }}
    </button>
  </div>
</template>

<style scoped>
.step2 {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.step2__title {
  font-size: 20px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
  margin: 0;
}

.step2__bookings {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.step2__booking-item {
  padding: 24px;
  border: 1px solid #e8e8e8;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step2__booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.step2__booking-number {
  font-size: 14px;
  color: #2c3e50;
  letter-spacing: 0.05em;
}

.step2__remove-btn {
  padding: 6px 12px;
  font-size: 12px;
  color: #c0392b;
  background: none;
  border: 1px solid #c0392b;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.step2__remove-btn:hover {
  background-color: #c0392b;
  color: #ffffff;
}

.step2__overlap-error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}

.step2__booking-fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step2__time-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.step2__add-btn {
  padding: 16px;
  font-size: 14px;
  color: #2c3e50;
  background: none;
  border: 1px solid #2c3e50;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
  letter-spacing: 0.05em;
}

.step2__add-btn:hover {
  background-color: #2c3e50;
  color: #ffffff;
}
</style>
