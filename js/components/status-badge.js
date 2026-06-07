Vue.component('status-badge', {
  template: '#tpl-badge',
  props: { qty: { type: Number, required: true }, safety: { type: Number, required: true } },
  computed: {
    status() { return this.qty === 0 ? 'kosong' : this.qty < this.safety ? 'menipis' : 'aman'; },
    label()  { return { aman:'Aman', menipis:'Menipis', kosong:'Kosong' }[this.status]; },
    cls()    { return { aman:'b-ok', menipis:'b-warn', kosong:'b-danger' }[this.status]; },
    icon()   { return { aman:'✔', menipis:'⚠', kosong:'✖' }[this.status]; }
  }
});
