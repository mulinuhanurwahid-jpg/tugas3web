Vue.component("status-badge", {
  props: ["qty", "safety"],

  computed: {
    status() {
      if (this.qty == 0) {
        return "Kosong";
      }

      if (this.qty < this.safety) {
        return "Menipis";
      }

      return "Aman";
    },
  },

  template: `

<div>

<span
v-if="status==='Aman'"
class="aman">

✔ Aman

</span>

<span
v-else-if="status==='Menipis'"
class="warning">

⚠ Menipis

</span>

<span
v-else
class="danger">

✖ Kosong

</span>

</div>
`,
});
