import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LabelDropdown from '@/components/form/LabelDropdown.vue'

describe('LabelDropdown', () => {
  const options = [
    { value: 'en', label: 'English' },
    { value: 'zh-TW', label: '繁體中文' },
    { value: 'zh-CN', label: '简体中文' }
  ]

  it('renders label correctly', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options
      }
    })

    expect(wrapper.find('label').text()).toBe('Language')
  })

  it('does not render label when label prop is not provided', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        options
      }
    })

    expect(wrapper.find('label').exists()).toBe(false)
  })

  it('shows required indicator when required is true', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options,
        required: true
      }
    })

    expect(wrapper.find('.label-dropdown__required').exists()).toBe(true)
  })

  it('does not show required indicator when required is false', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options,
        required: false
      }
    })

    expect(wrapper.find('.label-dropdown__required').exists()).toBe(false)
  })

  it('renders all options correctly', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options
      }
    })

    const optionElements = wrapper.findAll('option')
    expect(optionElements).toHaveLength(3)
    expect(optionElements[0].text()).toBe('English')
    expect(optionElements[1].text()).toBe('繁體中文')
    expect(optionElements[2].text()).toBe('简体中文')
  })

  it('sets selected option based on modelValue', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'zh-TW',
        label: 'Language',
        options
      }
    })

    const select = wrapper.find('select')
    expect(select.element.value).toBe('zh-TW')
  })

  it('emits update:modelValue and change events when selection changes', async () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options
      }
    })

    const select = wrapper.find('select')
    await select.setValue('zh-CN')
    
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['zh-CN'])
    expect(wrapper.emitted('change')).toBeTruthy()
    expect(wrapper.emitted('change')![0]).toEqual(['zh-CN'])
  })

  it('applies error class and shows error message when error prop is provided', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options,
        error: 'Please select a language'
      }
    })

    expect(wrapper.find('.label-dropdown__select--error').exists()).toBe(true)
    expect(wrapper.find('.label-dropdown__error').text()).toBe('Please select a language')
  })

  it('does not show error when error prop is not provided', () => {
    const wrapper = mount(LabelDropdown, {
      props: {
        modelValue: 'en',
        label: 'Language',
        options
      }
    })

    expect(wrapper.find('.label-dropdown__error').exists()).toBe(false)
  })
})
