<script setup lang="ts">
defineProps<{
  modelValue: string
  label?: string
  options: { value: string; label: string }[]
  error?: string
  required?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}>()

const handleChange = (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <div class="label-dropdown">
    <label v-if="label" class="label-dropdown__label">
      {{ label }}
      <span v-if="required" class="label-dropdown__required">*</span>
    </label>
    <div class="label-dropdown__wrapper">
      <select
        class="label-dropdown__select"
        :class="{ 'label-dropdown__select--error': error }"
        :value="modelValue"
        @change="handleChange"
      >
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
      <span class="label-dropdown__arrow">&#8964;</span>
    </div>
    <span v-if="error" class="label-dropdown__error">{{ error }}</span>
  </div>
</template>

<style scoped>
.label-dropdown {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label-dropdown__label {
  font-size: 12px;
  color: #2c3e50;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.label-dropdown__required {
  color: #c0392b;
  margin-left: 2px;
}

.label-dropdown__wrapper {
  position: relative;
}

.label-dropdown__select {
  width: 100%;
  padding: 12px 36px 12px 12px;
  font-size: 14px;
  color: #2c3e50;
  background-color: #ffffff;
  border: 1px solid #d0d0d0;
  border-radius: 2px;
  appearance: none;
  cursor: pointer;
  outline: none;
  letter-spacing: 0.02em;
  transition: border-color 0.2s ease;
}

.label-dropdown__select:focus {
  border-color: #2c3e50;
}

.label-dropdown__select--error {
  border-color: #c0392b;
}

.label-dropdown__arrow {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: #666666;
  pointer-events: none;
  line-height: 1;
}

.label-dropdown__error {
  font-size: 12px;
  color: #c0392b;
  letter-spacing: 0.02em;
}
</style>
