Vue.component("app-modal", {
  props: ["show"],

  template: `

<div
v-if="show"
class="modal">

<div class="modal-content">

<slot></slot>

</div>

</div>
`,
});
