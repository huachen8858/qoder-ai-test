<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import LabelDropdown from '@/components/form/LabelDropdown.vue'
import type { Locale } from '@/plugins/i18n'

const { t, locale } = useI18n()

const langOptions = computed(() => [
  { value: 'en', label: t('lang.en') },
  { value: 'zh-TW', label: t('lang.zhTW') },
  { value: 'zh-CN', label: t('lang.zhCN') }
])

const currentLocale = computed({
  get: () => locale.value,
  set: (val: string) => { locale.value = val as Locale }
})
</script>

<template>
  <nav class="navbar">
    <span class="navbar__brand">{{ t('nav.brand') }}</span>
    <div class="navbar__lang">
      <LabelDropdown
        v-model="currentLocale"
        :options="langOptions"
      />
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  height: 56px;
  background-color: #faf9f7;
  border-bottom: 1px solid #e8e8e8;
}

.navbar__brand {
  font-size: 15px;
  font-weight: 500;
  color: #2c3e50;
  letter-spacing: 0.08em;
}

.navbar__lang {
  width: 160px;
}

.navbar__lang :deep(.label-dropdown__select) {
  padding: 8px 32px 8px 10px;
  font-size: 13px;
  border-color: #e8e8e8;
  background-color: transparent;
}

.navbar__lang :deep(.label-dropdown__select:focus) {
  border-color: #2c3e50;
}
</style>
