<script setup>
import { defineProps } from 'vue'

defineProps({
  name: String,
})
</script>
<template>
  <h1>Learn all about vue-router with a shop app analogy</h1>
  <p>{{ name }}</p>
</template>
