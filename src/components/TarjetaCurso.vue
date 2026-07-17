<!-- src/components/Card.vue -->
<template>
  <div class="card shadow-sm h-100">
    <div class="card-body d-flex flex-column">
      <h5 class="card-title"><strong>Nombre:</strong>{{ nombre }}</h5>
      <span class="badge bg-primary">Créditos:{{ creditos.toFixed(2) }}</span>

      <div class="card-footer">
        Docente: {{ nombreDocente }}
      </div>
    </div>
  </div>
</template>

<script setup>

defineProps({

  nombre: {
    type: String,
    required: true
  },
  creditos: {
    type: Number,
    required: true,
  },
  nombreDocente: {
    type: String,
    required: true,
  }
})


</script>

<style scoped>
.card {
  box-shadow: 10px 10px 5px 0px rgba(133,126,133,1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 15px 15px 10px 0px rgba(100,100,100,1);
}
.card-title {
  color: #0d6efd;
  font-weight: 600;
}
.imagen-producto {
  width: 100%;
  height: 250px;
  object-fit: cover;
}
</style>
