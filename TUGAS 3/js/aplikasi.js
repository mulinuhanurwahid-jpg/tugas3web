new Vue({
  el: "#app",

  data: {
    tab: "stok",

    stok: [],
    tracking: [],

    upbjjList: [],
    kategoriList: [],

    paket: [],
    pengirimanList: [],
  },

  async created() {
    const data = await api.getData();

    this.stok = data.stok;
    this.tracking = data.tracking;

    this.upbjjList = data.upbjjList;

    this.kategoriList = data.kategoriList;

    this.paket = data.paket;

    this.pengirimanList = data.pengirimanList;
  },
});
