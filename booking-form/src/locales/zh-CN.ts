export default {
  nav: {
    brand: 'ABC Inc.',
    language: '语言'
  },
  lang: {
    en: 'English',
    zhTW: '繁體中文',
    zhCN: '简体中文'
  },
  form: {
    title: '预约表单',
    clearAll: '清除全部',
    clearConfirm: '确定要清除所有数据吗？',
    prev: '上一步',
    next: '下一步',
    submit: '确认提交'
  },
  step1: {
    title: '基本信息',
    name: '姓名',
    namePlaceholder: '请输入姓名',
    email: '电子邮件',
    emailPlaceholder: '请输入电子邮件',
    phone: '电话',
    phonePlaceholder: '请输入电话'
  },
  step2: {
    title: '预约时段',
    slot: '时段',
    add: '+ 新增时段',
    remove: '删除',
    date: '日期',
    startTime: '开始时间',
    endTime: '结束时间'
  },
  step3: {
    title: '确认信息',
    basicInfo: '基本信息',
    bookings: '预约时段',
    name: '姓名',
    email: '电子邮件',
    phone: '电话'
  },
  validation: {
    nameRequired: '请输入姓名',
    emailRequired: '请输入电子邮件',
    emailInvalid: '电子邮件格式不正确',
    phoneRequired: '请输入电话',
    phoneMinLength: '电话长度至少 9 位',
    dateRequired: '请选择日期',
    startTimeRequired: '请选择开始时间',
    endTimeRequired: '请选择结束时间',
    timeOrder: '结束时间必须晚于开始时间',
    timeOverlap: '此时段与时段 {n} 重叠'
  }
}
