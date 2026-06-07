Vue.component('do-tracking', {
  template: '#tpl-tracking',
  props: { data: Array, paketList: Array, pengirimanList: Array },

  data() {
    return {
      query: '',
      showForm: false,
      selectedPaket: null,
      errors: {},
      form: this.emptyForm()
    };
  },

  computed: {
    results() {
      const q = this.query.trim().toLowerCase();
      if (!q) return this.data;
      return this.data.filter(d => {
        const key = Object.keys(d)[0];
        const v = d[key];
        return key.toLowerCase().includes(q) || v.nim.includes(q);
      });
    },

    nextDO() {
      const yr = new Date().getFullYear();
      const nums = this.data.map(d => {
        const k = Object.keys(d)[0];
        const m = k.match(/DO\d+-(\d+)/);
        return m ? +m[1] : 0;
      });
      const seq = (Math.max(0, ...nums) + 1).toString().padStart(3, '0');
      return `DO${yr}-${seq}`;
    }
  },

  watch: {
    'form.paket'(kode) {
      this.selectedPaket = this.paketList.find(p => p.kode === kode) || null;
    }
  },

  filters: {
    rupiah(v) { return 'Rp ' + Number(v).toLocaleString('id-ID'); },
    tglIndo(v) {
      if (!v) return '-';
      const bln = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
      const d = new Date(v);
      return `${d.getDate()} ${bln[d.getMonth()]} ${d.getFullYear()}`;
    }
  },

  methods: {
    emptyForm() {
      const today = new Date().toISOString().split('T')[0];
      return { nim:'', nama:'', ekspedisi:'', paket:'', tanggalKirim: today };
    },

    validate() {
      const e = {}, f = this.form;
      if (!f.nim.trim())     e.nim = 'NIM wajib diisi';
      if (!f.nama.trim())    e.nama = 'Nama wajib diisi';
      if (!f.ekspedisi)      e.ekspedisi = 'Pilih ekspedisi';
      if (!f.paket)          e.paket = 'Pilih paket';
      if (!f.tanggalKirim)   e.tanggalKirim = 'Tanggal kirim wajib diisi';
      this.errors = e;
      return Object.keys(e).length === 0;
    },

    saveDO() {
      if (!this.validate()) return;
      const pk = this.paketList.find(p => p.kode === this.form.paket);
      const newDO = {};
      newDO[this.nextDO] = {
        nim: this.form.nim,
        nama: this.form.nama,
        status: 'Dalam Perjalanan',
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: this.form.tanggalKirim,
        paket: this.form.paket,
        total: pk ? pk.harga : 0,
        perjalanan: [{ waktu: new Date().toLocaleString('id-ID'), keterangan: 'DO dibuat' }]
      };
      this.$emit('add-do', newDO);
      this.form = this.emptyForm();
      this.selectedPaket = null;
      this.showForm = false;
    },

    onEnter(e) { if (e.key === 'Enter') this.saveDO(); },
    onEsc(e)   { if (e.key === 'Escape') this.query = ''; },

    addProgress(doObj) {
      const ket = prompt('Keterangan status perjalanan:');
      if (!ket) return;
      this.$emit('add-progress', { doKey: Object.keys(doObj)[0], keterangan: ket });
    },

    getVal(d) { return d[Object.keys(d)[0]]; },
    getKey(d) { return Object.keys(d)[0]; }
  }
});
