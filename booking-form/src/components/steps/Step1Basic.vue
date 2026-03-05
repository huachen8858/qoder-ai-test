<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import LabelInput from '@/components/form/LabelInput.vue'
import LabelPhone from '@/components/form/LabelPhone.vue'
import { useFormValidation } from '@/composables/useFormValidation'
import type { ValidationRule } from '@/types/form'

const { t } = useI18n()

interface Props {
  data: {
    name: string
    email: string
    phone: string
  }
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:data', value: { name: string; email: string; phone: string }): void
  (e: 'validate', isValid: boolean): void
}>()

const form = reactive({
  name: props.data.name,
  email: props.data.email,
  phone: props.data.phone
})

import { watch } from 'vue'

watch(form, (newValue) => {
  emit('update:data', { ...newValue })
}, { deep: true })

const { errors, validateField, getError, clearError } = useFormValidation()

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const nameRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.nameRequired') }
]

const emailRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.emailRequired') },
  { validator: (v: string) => emailRegex.test(v), message: t('validation.emailInvalid') }
]

const phoneRules = (): ValidationRule[] => [
  { validator: (v: string) => v.trim().length > 0, message: t('validation.phoneRequired') },
  { validator: (v: string) => v.length >= 9, message: t('validation.phoneMinLength') }
]

const validateName = () => validateField('name', form.name, nameRules())
const validateEmail = () => validateField('email', form.email, emailRules())
const validatePhone = () => validateField('phone', form.phone, phoneRules())

const validateStep = (): boolean => {
  const isNameValid = validateName()
  const isEmailValid = validateEmail()
  const isPhoneValid = validatePhone()
  const isValid = isNameValid && isEmailValid && isPhoneValid
  emit('validate', isValid)
  return isValid
}

defineExpose({ validateStep })
</script>

<template>
  <div class="step1">
    <h2 class="step1__title">{{ t('step1.title') }}</h2>
    <div class="step1__form">
      <LabelInput
        v-model="form.name"
        :label="t('step1.name')"
        :placeholder="t('step1.namePlaceholder')"
        :error="getError('name')"
        :required="true"
        @blur="validateName"
        @input="clearError('name')"
      />
      <LabelInput
        v-model="form.email"
        :label="t('step1.email')"
        type="email"
        :placeholder="t('step1.emailPlaceholder')"
        :error="getError('email')"
        :required="true"
        @blur="validateEmail"
        @input="clearError('email')"
      />
      <LabelPhone
        v-model="form.phone"
        :label="t('step1.phone')"
        :placeholder="t('step1.phonePlaceholder')"
        :error="getError('phone')"
        :required="true"
        @blur="validatePhone"
        @input="clearError('phone')"
      />
    </div>
  </div>
</template>

<style scoped>
.step1 {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.step1__title {
  font-size: 20px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
  margin: 0;
}

.step1__form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
