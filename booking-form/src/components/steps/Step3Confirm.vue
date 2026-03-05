<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { FormData } from '@/types/form'

const { t, locale } = useI18n()

interface Props {
  data: FormData
}

const props = defineProps<Props>()

const formatDate = (dateStr: string): string => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString(locale.value === 'en' ? 'en-US' : locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatTime = (timeStr: string): string => {
  if (!timeStr) return ''
  return timeStr
}
</script>

<template>
  <div class="step3">
    <h2 class="step3__title">{{ t('step3.title') }}</h2>
    
    <div class="step3__section">
      <h3 class="step3__section-title">{{ t('step3.basicInfo') }}</h3>
      <div class="step3__info-grid">
        <div class="step3__info-item">
          <span class="step3__info-label">{{ t('step3.name') }}</span>
          <span class="step3__info-value">{{ data.name }}</span>
        </div>
        <div class="step3__info-item">
          <span class="step3__info-label">{{ t('step3.email') }}</span>
          <span class="step3__info-value">{{ data.email }}</span>
        </div>
        <div class="step3__info-item">
          <span class="step3__info-label">{{ t('step3.phone') }}</span>
          <span class="step3__info-value">{{ data.phone }}</span>
        </div>
      </div>
    </div>

    <div class="step3__section">
      <h3 class="step3__section-title">{{ t('step3.bookings') }}</h3>
      <div class="step3__bookings">
        <div
          v-for="(booking, index) in data.bookings"
          :key="index"
          class="step3__booking-item"
        >
          <span class="step3__booking-number">{{ index + 1 }}</span>
          <div class="step3__booking-details">
            <span class="step3__booking-date">{{ formatDate(booking.date) }}</span>
            <span class="step3__booking-time">
              {{ formatTime(booking.startTime) }} - {{ formatTime(booking.endTime) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.step3 {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.step3__title {
  font-size: 20px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
  margin: 0;
}

.step3__section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step3__section-title {
  font-size: 14px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
  margin: 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #e8e8e8;
}

.step3__info-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.step3__info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.step3__info-label {
  font-size: 14px;
  color: #666666;
  letter-spacing: 0.02em;
}

.step3__info-value {
  font-size: 14px;
  color: #2c3e50;
  letter-spacing: 0.02em;
}

.step3__bookings {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step3__booking-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background-color: #faf9f7;
  border-radius: 2px;
}

.step3__booking-number {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #2c3e50;
  border: 1px solid #2c3e50;
  border-radius: 50%;
}

.step3__booking-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step3__booking-date {
  font-size: 14px;
  color: #2c3e50;
  letter-spacing: 0.02em;
}

.step3__booking-time {
  font-size: 12px;
  color: #666666;
  letter-spacing: 0.02em;
}
</style>
