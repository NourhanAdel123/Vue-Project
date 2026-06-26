<script>
export default {
  data() {
    return {
      name: 'shehab gamal el deen',
      status: 'active',
      tasks: ['task 1', 'task 2', 'task 3'],
      link: 'https://www.youtube.com/',
    }
  },
  methods: {
    toggleStatus() {
      if (this.status === 'active') {
        this.status = 'inactive'
      } else {
        this.status = 'active'
      }
    },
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
