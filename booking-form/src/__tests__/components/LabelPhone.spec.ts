import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import LabelPhone from '@/components/form/LabelPhone.vue'

describe('LabelPhone', () => {
  it('renders label and placeholder correctly', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone Number',
        placeholder: 'Enter phone'
      }
    })

    expect(wrapper.find('label').text()).toBe('Phone Number')
    expect(wrapper.find('input').attributes('placeholder')).toBe('Enter phone')
  })

  it('shows required indicator when required is true', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone',
        required: true
      }
    })

    expect(wrapper.find('.label-phone__required').exists()).toBe(true)
  })

  it('does not show required indicator when required is false', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone',
        required: false
      }
    })

    expect(wrapper.find('.label-phone__required').exists()).toBe(false)
  })

  it('filters non-numeric characters on input', async () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    const input = wrapper.find('input')
    await input.setValue('abc123def')
    
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['123'])
  })

  it('limits input to 10 digits', async () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    const input = wrapper.find('input')
    await input.setValue('123456789012345')
    
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['1234567890'])
  })

  it('emits update:modelValue and input events on valid input', async () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    const input = wrapper.find('input')
    await input.setValue('987654321')
    
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['987654321'])
    expect(wrapper.emitted('input')).toBeTruthy()
  })

  it('emits blur event when input loses focus', async () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    const input = wrapper.find('input')
    await input.trigger('blur')
    
    expect(wrapper.emitted('blur')).toBeTruthy()
  })

  it('applies error class and shows error message when error prop is provided', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone',
        error: 'Invalid phone number'
      }
    })

    expect(wrapper.find('.label-phone__input--error').exists()).toBe(true)
    expect(wrapper.find('.label-phone__error').text()).toBe('Invalid phone number')
  })

  it('uses tel input type', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    expect(wrapper.find('input').attributes('type')).toBe('tel')
  })

  it('sets maxlength to 10', () => {
    const wrapper = mount(LabelPhone, {
      props: {
        modelValue: '',
        label: 'Phone'
      }
    })

    expect(wrapper.find('input').attributes('maxlength')).toBe('10')
  })
})
