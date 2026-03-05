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
  <div class="label-timepicker">
    <label class="label-timepicker__label">
      {{ label }}
      <span v-if="required" class="label-timepicker__required">*</span>
    </label>
    <input
      type="time"
      :value="modelValue"
      class="label-timepicker__input"
      :class="{ 'label-timepicker__input--error': error }"
      @change="handleChange"
      @blur="handleBlur"
    />
    <span v-if="error" class="label-timepicker__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.label-timepicker {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-timepicker__label {
  font-size: 14px;
  font-weight: 400;
  color: #2c3e50;
  letter-spacing: 0.05em;
}

.label-timepicker__required {
  color: #c0392b;
  margin-left: 2px;
}

.label-timepicker__input {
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

.label-timepicker__input:focus {
  border-color: #2c3e50;
}

.label-timepicker__input--error {
  border-color: #c0392b;
}

.label-timepicker__error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}
</style>
