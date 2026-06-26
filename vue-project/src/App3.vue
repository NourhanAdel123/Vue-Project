<script setup>
import { ref, onMounted } from 'vue'

const name = 'shehab gamal el deen'
const status = ref('active')
const tasks = ref(['task 1', 'task 2', 'task 3'])
const newTask = ref('')
const link = 'https://www.youtube.com/'

const toggleStatus = () => {
  if (status.value === 'active') {
    status.value = 'inactive'
  } else {
    status.value = 'active'
  }
}

const addTask = () => {
  if (newTask.value != '') {
    tasks.value.push(newTask.value)
    newTask.value = ''
  }
}

const deleteTask = (index) => {
  tasks.value.splice(index, 1)
}

onMounted(async () => {
  try {
    const res = await fetch(
      'https://jsonplaceholder.typicode.com/todos/?_limit=10',
    )
    const data = await res.json()
    // tasks.value.push(...data.map((todo) => todo.title))
    tasks.value = data.map((todo) => todo.title)
  } catch (err) {
    console.log(err)
  }
})
</script>

<template>
  <h1>{{ name }}</h1>

  <p v-if="status === 'active'">he is active</p>
  <p v-else-if="status === 'inactive'">he is inactive</p>
  <p v-else>he is pending</p>

  <ul>
    <li v-for="(task, index) in tasks" :key="index">
      {{ task }}
      <button v-on:click="deleteTask(index)">X</button>
    </li>
  </ul>

  <form @submit.prevent="addTask">
    <label for="newTask"></label>
    <input type="text" name="newTask" id="newTask" v-model="newTask" />
    <button type="submit">add task</button>
  </form>

  <!-- <a v-bind:href="link">link</a> -->
  <a :href="link">link</a>
  <!-- <a href="link">link</a> -->

  <!-- <button v-on:click="toggleStatus">toggleStatus</button> -->
  <button @click="toggleStatus">toggleStatus</button>
</template>
