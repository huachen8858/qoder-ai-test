<script setup lang="ts">
interface Props {
  modelValue: string
  label: string
  placeholder?: string
  error?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  error: '',
  required: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
  (e: 'input'): void
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value.replace(/\D/g, '').slice(0, 10)
  emit('update:modelValue', value)
  emit('input')
}

const handleBlur = () => {
  emit('blur')
}
</script>

<template>
  <div class="label-phone">
    <label class="label-phone__label">
      {{ label }}
      <span v-if="required" class="label-phone__required">*</span>
    </label>
    <input
      type="tel"
      :value="modelValue"
      :placeholder="placeholder"
      class="label-phone__input"
      :class="{ 'label-phone__input--error': error }"
      @input="handleInput"
      @blur="handleBlur"
      maxlength="10"
    />
    <span v-if="error" class="label-phone__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.label-phone {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-phone__label {
  font-size: 14px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
}

.label-phone__required {
  color: #c0392b;
  margin-left: 2px;
}

.label-phone__input {
  padding: 12px 16px;
  border: 1px solid #d0d0d0;
  border-radius: 2px;
  font-size: 16px;
  color: #2c3e50;
  background-color: #ffffff;
  transition: border-color 0.2s ease;
  outline: none;
}

.label-phone__input:focus {
  border-color: #2c3e50;
}

.label-phone__input--error {
  border-color: #c0392b;
}

.label-phone__input::placeholder {
  color: #a0a0a0;
}

.label-phone__error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}
</style>
