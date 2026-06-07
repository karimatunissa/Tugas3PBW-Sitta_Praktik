Vue.component('app-modal', {
  template: '#tpl-modal',
  props: {
    show:    { type: Boolean, default: false },
    title:   { type: String, default: '' },
    confirm: { type: Boolean, default: false }
  },
  methods: {
    close()   { this.$emit('close'); },
    submit()  { this.$emit('submit'); }
  }
});
