<template>
  <div class="text-center mt-3">
    <button
      v-for="(btn, index) in merged.buttons"
      :key="index"
      :class="btn.class"
      @click="$emit(btn.event)"

    >
      {{ btn.text }}
    </button>
  </div>
</template>

<script>
import { BUTTONS_RECIPE } from '../Recipes/rCommonButtons.js'

export default {
  name: 'CommonButtons',
  props: {
    item: { type: Object, default: () => ({}) },
  },
  computed: {
    merged() {
      return {
        ...BUTTONS_RECIPE,
        ...this.item,
      }
    },
  },
}
</script>

