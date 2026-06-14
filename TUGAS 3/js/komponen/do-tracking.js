Vue.component("do-tracking", {
  props: ["tracking", "paket", "pengirimanList"],

  data() {
    return {
      keyword: "",

      form: {
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
      },

      progressText: "",
    };
  },

  computed: {
    hasilCari() {
      return this.tracking.filter((item) => {
        const key = Object.keys(item)[0];

        return (
          key.includes(this.keyword) || item[key].nim.includes(this.keyword)
        );
      });
    },

    detailPaket() {
      return this.paket.find((p) => p.kode == this.form.paket);
    },
  },

  methods: {
    generateDO() {
      const nomor = this.tracking.length + 1;

      const tahun = new Date().getFullYear();

      return `DO${tahun}-${String(nomor).padStart(4, "0")}`;
    },

    formatTanggal(tanggal) {
      return new Date(tanggal).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    },

    rupiah(nilai) {
      return "Rp " + nilai.toLocaleString();
    },

    resetCari() {
      this.keyword = "";
    },

    tambahDO() {
      const nomorDO = this.generateDO();

      const dataBaru = {};

      dataBaru[nomorDO] = {
        nim: this.form.nim,
        nama: this.form.nama,
        status: "Diproses",
        ekspedisi: this.form.ekspedisi,
        tanggalKirim: new Date().toISOString().split("T")[0],

        paket: this.form.paket,

        total: this.detailPaket.harga,

        perjalanan: [],
      };

      this.tracking.push(dataBaru);
    },

    tambahProgress(item) {
      const key = Object.keys(item)[0];

      item[key].perjalanan.push({
        waktu: new Date().toLocaleString(),

        keterangan: this.progressText,
      });

      this.progressText = "";
    },
  },

  template: `

<div>

<h2>
Tracking Delivery Order
</h2>

<input
v-model="keyword"
placeholder="Cari DO/NIM"

@keyup.enter="keyword"
@keyup.esc="resetCari">

<div
v-for="(item,index)
in hasilCari">

<div
v-for="(value,key)
in item">

<hr>

<h3>{{key}}</h3>

<p>
Nama:
{{value.nama}}
</p>

<p>
NIM:
{{value.nim}}
</p>

<p>
Status:
{{value.status}}
</p>

<p>
Tanggal:
{{formatTanggal(
value.tanggalKirim
)}}
</p>

<p>
Total:
{{rupiah(
value.total
)}}
</p>

<h4>
Riwayat Pengiriman
</h4>

<ul>

<li
v-for="jalan
in value.perjalanan">

{{jalan.waktu}}
-
{{jalan.keterangan}}

</li>

</ul>

<input
v-model="progressText"
placeholder="Tambah Progress">

<button
@click="tambahProgress(item)">

Tambah Progress

</button>

</div>

</div>

<hr>

<h3>Tambah Delivery Order</h3>

<input
v-model="form.nim"
placeholder="NIM">

<input
v-model="form.nama"
placeholder="Nama">

<select
v-model="form.ekspedisi">

<option value="">
Pilih Ekspedisi
</option>

<option
v-for="e
in pengirimanList"
:value="e.nama">

{{e.nama}}

</option>

</select>

<select
v-model="form.paket">

<option value="">
Pilih Paket
</option>

<option
v-for="p
in paket"
:value="p.kode">

{{p.kode}}
-
{{p.nama}}

</option>

</select>

<div
v-if="detailPaket">

<p>
Isi Paket:
</p>

<ul>

<li
v-for="isi
in detailPaket.isi">

{{isi}}

</li>

</ul>

<p>
Harga:
{{rupiah(
detailPaket.harga
)}}
</p>

</div>

<button
@click="tambahDO">

Tambah DO

</button>

</div>
`,
});
