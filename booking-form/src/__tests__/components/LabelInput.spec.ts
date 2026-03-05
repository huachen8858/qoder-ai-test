import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LabelInput from '@/components/form/LabelInput.vue'

describe('LabelInput', () => {
  it('renders label and placeholder correctly', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name',
        placeholder: 'Enter your name'
      }
    })

    expect(wrapper.find('label').text()).toBe('Name')
    expect(wrapper.find('input').attributes('placeholder')).toBe('Enter your name')
  })

  it('shows required indicator when required is true', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name',
        required: true
      }
    })

    expect(wrapper.find('.label-input__required').exists()).toBe(true)
  })

  it('does not show required indicator when required is false', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name',
        required: false
      }
    })

    expect(wrapper.find('.label-input__required').exists()).toBe(false)
  })

  it('uses provided type attribute', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Email',
        type: 'email'
      }
    })

    expect(wrapper.find('input').attributes('type')).toBe('email')
  })

  it('defaults to text type when type is not provided', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name'
      }
    })

    expect(wrapper.find('input').attributes('type')).toBe('text')
  })

  it('emits update:modelValue event on input', async () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name'
      }
    })

    const input = wrapper.find('input')
    await input.setValue('John Doe')
    
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['John Doe'])
  })

  it('emits input event on input', async () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name'
      }
    })

    const input = wrapper.find('input')
    await input.setValue('Jane')
    
    expect(wrapper.emitted('input')).toBeTruthy()
  })

  it('emits blur event when input loses focus', async () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name'
      }
    })

    const input = wrapper.find('input')
    await input.trigger('blur')
    
    expect(wrapper.emitted('blur')).toBeTruthy()
  })

  it('applies error class and shows error message when error prop is provided', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name',
        error: 'Name is required'
      }
    })

    expect(wrapper.find('.label-input__input--error').exists()).toBe(true)
    expect(wrapper.find('.label-input__error').text()).toBe('Name is required')
  })

  it('does not show error when error prop is not provided', () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: '',
        label: 'Name'
      }
    })

    expect(wrapper.find('.label-input__error').exists()).toBe(false)
  })

  it('binds modelValue to input value', async () => {
    const wrapper = mount(LabelInput, {
      props: {
        modelValue: 'Initial Value',
        label: 'Name'
      }
    })

    expect(wrapper.find('input').element.value).toBe('Initial Value')
    
    await wrapper.setProps({ modelValue: 'Updated Value' })
    expect(wrapper.find('input').element.value).toBe('Updated Value')
  })
})
