<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const storeId = route.params.storeId
</script>

<template>
  <div class="menu-page page-container">
    <h1 class="text-xl font-bold p-4">菜单页 - 门店{{ storeId }}</h1>
  </div>
</template>
