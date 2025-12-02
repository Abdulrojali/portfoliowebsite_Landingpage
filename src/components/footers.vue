<template>
    <!-- FOOTER -->
    <footer class="footer fade-up">
      <p>&copy; 2025 {{ name }} . All rights reserved.</p>
    </footer>

</template>

<script setup>
defineProps({
  name:{type:String}
})
</script>

<style scoped>
/* Footer */
footer {
  text-align: center;
  padding: 1rem;
  background: #0f172a;
  border-top: 1px solid #1e293b;
}

/* Fade Animation */
.fade-up {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.fade-up.visible {
  opacity: 1;
  transform: translateY(0);
}
</style>