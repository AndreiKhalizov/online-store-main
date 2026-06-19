<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g :opacity="opacity">
      <path
        d="M12.5 3.5L3.5 12.5"
        :stroke="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M12.5 12.5L3.5 3.5"
        :stroke="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>

<script setup>
defineProps({
  size: {
    type: [String, Number],
    default: 16
  },
  color: {
    type: String,
    default: '#19242F'
  },
  opacity: {
    type: [String, Number],
    default: 0.25
  }
})
</script>