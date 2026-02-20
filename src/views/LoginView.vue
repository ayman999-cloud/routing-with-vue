<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { makeLogin } from '@/router'
const router = useRouter()
const username = ref('')

function login() {
  if (username.value.toLowerCase() === 'admin') {
    makeLogin()
    router.push({ name: 'admin' })
  } else {
    router.push({ name: 'accessDenied' })
  }
}
</script>
<template>
  <div>
    <h1>Login</h1>
    <input type="text" v-model="username" placeholder="Enter Username" />
    <button @click="login">Login</button>
  </div>
</template>
