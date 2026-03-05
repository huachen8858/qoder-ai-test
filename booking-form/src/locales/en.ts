export default {
  nav: {
    brand: 'ABC Inc.',
    language: 'Language'
  },
  lang: {
    en: 'English',
    zhTW: 'Traditional Chinese',
    zhCN: 'Simplified Chinese'
  },
  form: {
    title: 'Booking Form',
    clearAll: 'Clear All',
    clearConfirm: 'Clear all data?',
    prev: 'Back',
    next: 'Next',
    submit: 'Submit'
  },
  step1: {
    title: 'Basic Information',
    name: 'Name',
    namePlaceholder: 'Enter your name',
    email: 'Email',
    emailPlaceholder: 'Enter your email',
    phone: 'Phone',
    phonePlaceholder: 'Enter your phone number'
  },
  step2: {
    title: 'Booking Slots',
    slot: 'Slot',
    add: '+ Add Slot',
    remove: 'Remove',
    date: 'Date',
    startTime: 'Start Time',
    endTime: 'End Time'
  },
  step3: {
    title: 'Confirm Details',
    basicInfo: 'Basic Information',
    bookings: 'Booking Slots',
    name: 'Name',
    email: 'Email',
    phone: 'Phone'
  },
  validation: {
    nameRequired: 'Please enter your name',
    emailRequired: 'Please enter your email',
    emailInvalid: 'Invalid email format',
    phoneRequired: 'Please enter your phone number',
    phoneMinLength: 'Phone must be at least 9 digits',
    dateRequired: 'Please select a date',
    startTimeRequired: 'Please select a start time',
    endTimeRequired: 'Please select an end time',
    timeOrder: 'End time must be after start time',
    timeOverlap: 'This slot overlaps with slot {n}'
  }
}
