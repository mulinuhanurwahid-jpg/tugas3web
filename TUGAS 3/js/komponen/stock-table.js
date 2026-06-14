Vue.component("ba-stock-table", {
  template: "#tpl-stock",
  props: ["initialdata", "upbjj", "kategorimap"],
  data: function () {
    return {
      items: [],
      editId: null,
      form: {},
      filterUpbjj: "",
      filterKat: "",
      filterLowStock: false, // Cek jika qty < safety
      filterEmpty: false, // Cek jika qty = 0
      sortBy: "judul",
      sortOrder: 1, // 1 asc, -1 desc
    };
  },
  mounted() {
    this.items = this.initialdata || [];
  },
  computed: {
    filteredItems() {
      let result = this.items;

      // 1. Filter by UPBJJ (Dependent Options logic happens here implicitly via computed property for dropdown)
      // Namun di template kita akan buat computed untuk list Kategori dinamis.

      if (this.filterUpbjj) {
        result = result.filter((i) => i.upbjj === this.filterUpbjj);
      }
      if (this.filterKat) {
        result = result.filter((i) => i.kategori === this.filterKat);
      }
      if (this.filterLowStock) {
        result = result.filter((i) => i.qty < i.safety && i.qty > 0);
      }
      if (this.filterEmpty) {
        result = result.filter((i) => i.qty === 0);
      }

      // Sorting
      return result.sort((a, b) => {
        let mod = this.sortOrder;
        if (a[this.sortBy] < b[this.sortBy]) return -1 * mod;
        if (a[this.sortBy] > b[this.sortBy]) return 1 * mod;
        return 0;
      });
    },
    uniqueUpbjjList() {
      // Mengambil UPBJJ unik dari data atau props
      return [...new Set(this.items.map((i) => i.upbjj))];
    },
    availableKategori() {
      if (!this.filterUpbjj) return [];
      // Coba lihat di map props, jika tidak ada fallback ke data items
      return (
        this.kategoriMap[this.filterUpbjj] || [
          ...new Set(
            this.items
              .filter((i) => i.upbjj === this.filterUpbjj)
              .map((i) => i.kategori),
          ),
        ]
      );
    },
  },
  methods: {
    getStatus(item) {
      if (item.qty === 0) return { label: "Kosong", color: "red", icon: "❌" };
      if (item.qty < item.safety)
        return { label: "Menipis", color: "orange", icon: "⚠️" };
      return { label: "Aman", color: "green", check: "✔️" };
    },
    formatRupiah(num) {
      return "Rp " + num.toLocaleString();
    },
    startEdit(item) {
      this.editId = item.id;
      this.form = { ...item }; // Clone object
    },
    cancelEdit() {
      this.editId = null;
      this.form = {};
    },
    saveEdit() {
      // Validasi sederhana
      if (!this.form.judul || !this.form.kode)
        return alert("Kode dan Judul wajib!");

      const idx = this.items.findIndex((i) => i.id === this.editId);
      if (idx !== -1) {
        // Vue.set untuk ensure reactivity
        this.items.splice(idx, 1, this.form);
      }
      this.editId = null;
      this.form = {};
    },
    deleteItem(id) {
      if (confirm("Yakin hapus data ini?")) {
        this.items = this.items.filter((i) => i.id !== id);
      }
    },
    addNew() {
      // Fitur Create data baru (Quick Add)
      const newId = this.items.length
        ? Math.max(...this.items.map((i) => i.id)) + 1
        : 1;
      const newItem = {
        id: newId,
        kode: "NEW",
        judul: "Judul Baru",
        kategori: this.filterKat || "Umum",
        upbjj: this.filterUpbjj || "Jakarta",
        lokasiRak: "Z-99",
        harga: 0,
        qty: 0,
        safety: 1,
      };
      this.items.push(newItem);
      this.startEdit(newItem); // Langsung masuk mode edit
    },
    resetFilter() {
      this.filterUpbjj = "";
      this.filterKat = "";
      this.filterLowStock = false;
      this.filterEmpty = false;
    },
  },
});
