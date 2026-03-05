<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import Step1Basic from '@/components/steps/Step1Basic.vue'
import Step2Booking from '@/components/steps/Step2Booking.vue'
import Step3Confirm from '@/components/steps/Step3Confirm.vue'
import TheNavbar from '@/components/TheNavbar.vue'
import type { FormData } from '@/types/form'

const { t } = useI18n()

const currentStep = ref(1)
const totalSteps = 3
const formKey = ref(0)

const formData = reactive<FormData>({
  name: '',
  email: '',
  phone: '',
  bookings: []
})

const step1Ref = ref<InstanceType<typeof Step1Basic> | null>(null)
const step2Ref = ref<InstanceType<typeof Step2Booking> | null>(null)

const step1Data = ref({
  name: '',
  email: '',
  phone: ''
})

const step2Bookings = ref(formData.bookings)

const updateStep1Data = (data: { name: string; email: string; phone: string }) => {
  step1Data.value = data
  formData.name = data.name
  formData.email = data.email
  formData.phone = data.phone
}

const updateStep2Bookings = (bookings: FormData['bookings']) => {
  step2Bookings.value = bookings
  formData.bookings = bookings
}

const goToNext = () => {
  if (currentStep.value === 1) {
    const isValid = step1Ref.value?.validateStep()
    if (!isValid) return
  } else if (currentStep.value === 2) {
    const isValid = step2Ref.value?.validateStep()
    if (!isValid) return
  }
  
  if (currentStep.value < totalSteps) {
    currentStep.value++
  }
}

const goToPrev = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const submitForm = () => {
  console.log('=== 表單資料 ===')
  console.log(JSON.stringify(formData, null, 2))
  console.log('================')
  alert(t('form.submit') + ' - ' + 'console')
}

const clearAll = () => {
  if (confirm(t('form.clearConfirm'))) {
    step1Data.value = { name: '', email: '', phone: '' }
    step2Bookings.value = []
    formData.name = ''
    formData.email = ''
    formData.phone = ''
    formData.bookings = []
    currentStep.value = 1
    formKey.value++
  }
}
</script>

<template>
  <TheNavbar />
  <div class="app">
    <div class="form-container">
      <header class="form-header">
        <h1 class="form-header__title">{{ t('form.title') }}</h1>
        <div class="form-header__steps">
          <span 
            v-for="step in totalSteps" 
            :key="step"
            class="form-header__step"
            :class="{ 
              'form-header__step--active': step === currentStep,
              'form-header__step--completed': step < currentStep 
            }"
          >
            {{ step }}
          </span>
        </div>
      </header>

      <main class="form-content">
        <Step1Basic
          v-if="currentStep === 1"
          :key="`step1-${formKey}`"
          ref="step1Ref"
          :data="step1Data"
          @update:data="updateStep1Data"
        />
        <Step2Booking
          v-if="currentStep === 2"
          :key="`step2-${formKey}`"
          ref="step2Ref"
          :bookings="step2Bookings"
          @update:bookings="updateStep2Bookings"
        />
        <Step3Confirm
          v-if="currentStep === 3"
          :key="`step3-${formKey}`"
          :data="formData"
        />
      </main>

      <footer class="form-footer">
        <button
          v-if="currentStep > 1"
          type="button"
          class="form-footer__btn form-footer__btn--secondary"
          @click="goToPrev"
        >
          {{ t('form.prev') }}
        </button>
        <button
          v-if="currentStep < totalSteps"
          type="button"
          class="form-footer__btn form-footer__btn--primary"
          @click="goToNext"
        >
          {{ t('form.next') }}
        </button>
        <button
          v-if="currentStep === totalSteps"
          type="button"
          class="form-footer__btn form-footer__btn--primary"
          @click="submitForm"
        >
          {{ t('form.submit') }}
        </button>
      </footer>

      <div class="form-clear">
        <button
          type="button"
          class="form-clear__btn"
          @click="clearAll"
        >
          {{ t('form.clearAll') }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 104px 24px 48px;
  background-color: #faf9f7;
}

.form-container {
  width: 100%;
  max-width: 480px;
  background-color: #ffffff;
  padding: 48px;
  border-radius: 2px;
}

.form-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  margin-bottom: 48px;
}

.form-header__title {
  font-size: 24px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.1em;
  margin: 0;
}

.form-header__steps {
  display: flex;
  gap: 16px;
}

.form-header__step {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #a0a0a0;
  border: 1px solid #d0d0d0;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.form-header__step--active {
  color: #ffffff;
  background-color: #2c3e50;
  border-color: #2c3e50;
}

.form-header__step--completed {
  color: #2c3e50;
  border-color: #2c3e50;
}

.form-content {
  margin-bottom: 48px;
}

.form-footer {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.form-footer__btn {
  padding: 16px 32px;
  font-size: 14px;
  letter-spacing: 0.05em;
  border: 1px solid #2c3e50;
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;
}

.form-footer__btn--primary {
  color: #ffffff;
  background-color: #2c3e50;
}

.form-footer__btn--primary:hover {
  background-color: #1a252f;
}

.form-footer__btn--secondary {
  color: #2c3e50;
  background-color: transparent;
}

.form-footer__btn--secondary:hover {
  background-color: #f5f5f5;
}

.form-clear {
  display: flex;
  justify-content: center;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e8e8e8;
}

.form-clear__btn {
  padding: 8px 16px;
  font-size: 12px;
  color: #a0a0a0;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.2s ease;
  letter-spacing: 0.05em;
}

.form-clear__btn:hover {
  color: #c0392b;
}

@media (max-width: 600px) {
  .app {
    padding: 80px 16px 24px;
  }
  
  .form-container {
    padding: 32px 24px;
  }
  
  .form-footer__btn {
    flex: 1;
  }
}
</style>
