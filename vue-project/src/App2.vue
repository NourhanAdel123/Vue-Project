<script>
import { ref } from 'vue'
export default {
  setup() {
    const name = 'shehab gamal el deen'
    const status = ref('active')
    const tasks = ['task 1', 'task 2', 'task 3']
    const link = 'https://www.youtube.com/'

    const toggleStatus = () => {
      if (status.value === 'active') {
        status.value = 'inactive'
      } else {
        status.value = 'active'
      }
    }

    return {
      name,
      status,
      tasks,
      link,
      toggleStatus,
    }
  },
}
</script>

<template>
  <h1>{{ name }}</h1>

  <p v-if="status === 'active'">he is active</p>
  <p v-else-if="status === 'inactive'">he is inactive</p>
  <p v-else>he is pending</p>

  <ul>
    <li v-for="(task, index) in tasks" :key="index">
      {{ task }}
    </li>
  </ul>

  <!-- <a v-bind:href="link">link</a> -->
  <a :href="link">link</a>
  <!-- <a href="link">link</a> -->

  <!-- <button v-on:click="toggleStatus">toggleStatus</button> -->
  <button @click="toggleStatus">toggleStatus</button>
</template>
