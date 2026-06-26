<script setup>
import HeroSection from '@/components/HeroSection.vue'
import HomeCards from '@/components/HomeCards.vue'
import JobListings from '@/components/JobListings.vue'
</script>

<template>
  <HeroSection title="hello world from vue" subTitle="bah bahl" />
  <HomeCards />
  <JobListings :limit="3" :showButton="true" />
</template>
