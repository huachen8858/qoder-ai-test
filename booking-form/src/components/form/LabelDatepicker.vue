<script setup lang="ts">
interface Props {
  modelValue: string
  label: string
  error?: string
  required?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  error: '',
  required: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
  (e: 'change'): void
}>()

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
  emit('change')
}

const handleBlur = () => {
  emit('blur')
}
</script>

<template>
  <div class="label-datepicker">
    <label class="label-datepicker__label">
      {{ label }}
      <span v-if="required" class="label-datepicker__required">*</span>
    </label>
    <input
      type="date"
      :value="modelValue"
      class="label-datepicker__input"
      :class="{ 'label-datepicker__input--error': error }"
      @change="handleChange"
      @blur="handleBlur"
    />
    <span v-if="error" class="label-datepicker__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.label-datepicker {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-datepicker__label {
  font-size: 14px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
}

.label-datepicker__required {
  color: #c0392b;
  margin-left: 2px;
}

.label-datepicker__input {
  padding: 12px 16px;
  border: 1px solid #d0d0d0;
  border-radius: 2px;
  font-size: 16px;
  color: #2c3e50;
  background-color: #ffffff;
  transition: border-color 0.2s ease;
  outline: none;
  cursor: pointer;
}

.label-datepicker__input:focus {
  border-color: #2c3e50;
}

.label-datepicker__input--error {
  border-color: #c0392b;
}

.label-datepicker__error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}
</style>
