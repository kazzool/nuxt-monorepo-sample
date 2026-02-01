<template>
  <div>
    <h1>{{ $hello('SSR APP') }}</h1>
    
    <div>
      <ui-btn @click="showAlert"> button </ui-btn>
    </div>
  </div>
</template>

<script setup>
const showAlert = () => {
  alert('親コンポーネントからのアラート');
};
</script>