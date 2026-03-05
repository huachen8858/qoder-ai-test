<script setup lang="ts">
interface Props {
  modelValue: string
  label: string
  type?: string
  placeholder?: string
  error?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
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
  emit('update:modelValue', target.value)
  emit('input')
}

const handleBlur = () => {
  emit('blur')
}
</script>

<template>
  <div class="label-input">
    <label class="label-input__label">
      {{ label }}
      <span v-if="required" class="label-input__required">*</span>
    </label>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      class="label-input__input"
      :class="{ 'label-input__input--error': error }"
      @input="handleInput"
      @blur="handleBlur"
    />
    <span v-if="error" class="label-input__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.label-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-input__label {
  font-size: 14px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
}

.label-input__required {
  color: #c0392b;
  margin-left: 2px;
}

.label-input__input {
  padding: 12px 16px;
  border: 1px solid #d0d0d0;
  border-radius: 2px;
  font-size: 16px;
  color: #2c3e50;
  background-color: #ffffff;
  transition: border-color 0.2s ease;
  outline: none;
}

.label-input__input:focus {
  border-color: #2c3e50;
}

.label-input__input--error {
  border-color: #c0392b;
}

.label-input__input::placeholder {
  color: #a0a0a0;
}

.label-input__error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}
</style>
