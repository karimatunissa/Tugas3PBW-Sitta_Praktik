new Vue({
  el: '#app',
  data: {
    tab: 'stok',
    state: {
      stok: [],
      tracking: [],
      paket: [],
      upbjjList: [],
      kategoriList: [],
      pengirimanList: []
    }
  },

  async created() {
    const d = await ApiService.loadData();
    this.state.stok          = d.stok;
    this.state.tracking      = d.tracking;
    this.state.paket         = d.paket;
    this.state.upbjjList     = d.upbjjList;
    this.state.kategoriList  = d.kategoriList;
    this.state.pengirimanList = d.pengirimanList;
  },

  methods: {
    onAdd(item)    { this.state.stok.push(item); },
    onUpdate(item) {
      const i = this.state.stok.findIndex(s => s.kode === item.kode);
      if (i >= 0) Vue.set(this.state.stok, i, item);
    },
    onDelete(kode) { this.state.stok = this.state.stok.filter(s => s.kode !== kode); },
    onAddDO(newDO) { this.state.tracking.push(newDO); },
    onAddProgress({ doKey, keterangan }) {
      const entry = this.state.tracking.find(d => Object.keys(d)[0] === doKey);
      if (entry) entry[doKey].perjalanan.push({ waktu: new Date().toLocaleString('id-ID'), keterangan });
    }
  }
});
