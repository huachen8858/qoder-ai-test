export default {
  nav: {
    brand: 'ABC Inc.',
    language: '語言'
  },
  lang: {
    en: 'English',
    zhTW: '繁體中文',
    zhCN: '简体中文'
  },
  form: {
    title: '預約表單',
    clearAll: '清除全部',
    clearConfirm: '確定要清除所有資料嗎？',
    prev: '上一步',
    next: '下一步',
    submit: '確認送出'
  },
  step1: {
    title: '基本資料',
    name: '姓名',
    namePlaceholder: '請輸入姓名',
    email: 'Email',
    emailPlaceholder: '請輸入 Email',
    phone: '電話',
    phonePlaceholder: '請輸入電話'
  },
  step2: {
    title: '預約時段',
    slot: '時段',
    add: '+ 新增時段',
    remove: '刪除',
    date: '日期',
    startTime: '開始時間',
    endTime: '結束時間'
  },
  step3: {
    title: '確認資料',
    basicInfo: '基本資料',
    bookings: '預約時段',
    name: '姓名',
    email: 'Email',
    phone: '電話'
  },
  validation: {
    nameRequired: '請輸入姓名',
    emailRequired: '請輸入 Email',
    emailInvalid: 'Email 格式不正確',
    phoneRequired: '請輸入電話',
    phoneMinLength: '電話長度至少 9 碼',
    dateRequired: '請選擇日期',
    startTimeRequired: '請選擇開始時間',
    endTimeRequired: '請選擇結束時間',
    timeOrder: '結束時間必須晚於開始時間',
    timeOverlap: '此時段與時段 {n} 重疊'
  }
}
