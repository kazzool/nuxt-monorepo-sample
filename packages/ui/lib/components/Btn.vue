<template>
  <button @click="handleClick">
    <slot></slot>
  </button>
</template>

<script setup>
const handleClick = () => {
  alert('ボタンがクリックされました');
};
</script>

<style  scoped>
button { 
    border: none;
    padding: 10px 20px;
    background: blue;
    color: white;
    border-radius: 5px;
    /* some other stuff */
}
</style>