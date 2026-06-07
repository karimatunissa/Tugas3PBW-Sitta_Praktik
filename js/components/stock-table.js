Vue.component('ba-stock-table', {
  template: '#tpl-stock',
  props: { items: Array, upbjjList: Array, kategoriList: Array },

  data() {
    return {
      filterUpbjj: '',
      filterKategori: '',
      filterReorder: '',
      sortBy: 'judul',
      sortAsc: true,

      showAdd: false,
      showEdit: false,
      showDel: false,
      delTarget: null,
      editItem: null,
      errors: {},

      form: this.emptyForm()
    };
  },

  computed: {
    filteredItems() {
      let list = [...this.items];
      if (this.filterUpbjj)    list = list.filter(i => i.upbjj === this.filterUpbjj);
      if (this.filterKategori) list = list.filter(i => i.kategori === this.filterKategori);
      if (this.filterReorder === 'menipis') list = list.filter(i => i.qty > 0 && i.qty < i.safety);
      else if (this.filterReorder === 'kosong') list = list.filter(i => i.qty === 0);
      else if (this.filterReorder === 'semua') list = list.filter(i => i.qty < i.safety);
      list.sort((a, b) => {
        let va = a[this.sortBy], vb = b[this.sortBy];
        if (typeof va === 'string') va = va.toLowerCase(), vb = vb.toLowerCase();
        return this.sortAsc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
      });
      return list;
    },
    filteredKategori() {
      if (!this.filterUpbjj) return [];
      const set = new Set(this.items.filter(i => i.upbjj === this.filterUpbjj).map(i => i.kategori));
      return [...set];
    }
  },

  watch: {
    filterUpbjj(v) { if (!v) this.filterKategori = ''; },
    filterReorder(v) { if (v) this.filterUpbjj = '', this.filterKategori = ''; }
  },

  filters: {
    rupiah(v) { return 'Rp ' + Number(v).toLocaleString('id-ID'); },
    buah(v)   { return v + ' buah'; }
  },

  methods: {
    emptyForm() {
      return { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' };
    },

    setSort(col) {
      if (this.sortBy === col) this.sortAsc = !this.sortAsc;
      else { this.sortBy = col; this.sortAsc = true; }
    },

    resetFilter() {
      this.filterUpbjj = ''; this.filterKategori = ''; this.filterReorder = '';
      this.sortBy = 'judul'; this.sortAsc = true;
    },

    validate(f) {
      const e = {};
      if (!f.kode.trim())  e.kode  = 'Kode wajib diisi';
      if (!f.judul.trim()) e.judul = 'Judul wajib diisi';
      if (!f.upbjj)        e.upbjj = 'Pilih UPBJJ';
      if (!f.kategori)     e.kategori = 'Pilih kategori';
      if (f.harga <= 0)    e.harga = 'Harga harus > 0';
      this.errors = e;
      return Object.keys(e).length === 0;
    },

    openAdd()  { this.form = this.emptyForm(); this.errors = {}; this.showAdd = true; },
    saveAdd()  {
      if (!this.validate(this.form)) return;
      this.$emit('add', { ...this.form, harga: +this.form.harga, qty: +this.form.qty, safety: +this.form.safety });
      this.showAdd = false;
    },

    openEdit(item) { this.editItem = item; this.form = { ...item }; this.errors = {}; this.showEdit = true; },
    saveEdit() {
      if (!this.validate(this.form)) return;
      this.$emit('update', { ...this.form, harga: +this.form.harga, qty: +this.form.qty, safety: +this.form.safety });
      this.showEdit = false;
    },

    askDelete(item) { this.delTarget = item; this.showDel = true; },
    confirmDelete() { this.$emit('delete', this.delTarget.kode); this.showDel = false; },

    onEnterAdd(e)  { if (e.key === 'Enter') this.saveAdd(); },
    onEnterEdit(e) { if (e.key === 'Enter') this.saveEdit(); }
  }
});
