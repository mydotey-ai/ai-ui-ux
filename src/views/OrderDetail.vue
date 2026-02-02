<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const orderId = route.params.orderId
</script>

<template>
  <div class="order-detail-page page-container">
    <h1 class="text-xl font-bold p-4">订单详情 - {{ orderId }}</h1>
  </div>
</template>
