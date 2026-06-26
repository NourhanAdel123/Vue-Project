<script setup>
import { defineProps, ref, computed } from "vue";
import jobData from "@/DB/data.json";
import JobCard from "./JobCard.vue";

const props = defineProps({
  limit: {
    type: Number,
    default: undefined,
  },
  showButton: {
    type: Boolean,
    default: false,
  },
});

const jobs = ref(jobData.jobs);

const displayedJobs = computed(() => {
  if (props.limit) {
    return jobs.value.slice(0, props.limit);
  }
  return jobs.value;
});
</script>

<template>
  <section class="bg-blue-50 px-4 py-10">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">
        Browse Jobs
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <JobCard
          v-for="job in displayedJobs"
          :key="job.id"
          :job="job"
        />
      </div>
    </div>
  </section>
  <section v-if="showButton" class="m-auto max-w-lg my-10 px-6">
    <router-link
      to="/jobs"
      class="block bg-black text-white text-center py-4 px-6 rounded-xl hover:bg-gray-700"
    >
      View All Jobs
    </router-link>
  </section>
</template>
