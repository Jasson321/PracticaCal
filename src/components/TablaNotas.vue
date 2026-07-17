<template>
  <div>
    <h4>{{ estudiante.nombre }}</h4>

    <table class="table table-bordered">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Nota</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(nota, index) in estudiante.notas"
          :key="index"
        >
          <td>{{ index + 1 }}</td>
          <td>{{ nota }}</td>
        </tr>
      </tbody>

      <tfoot>
        <tr>
          <th>Promedio</th>
          <th
            :class="{
              'text-success': promedio >= 10.5,
              'text-danger': promedio < 10.5
            }"
          >
            {{ promedio.toFixed(2) }}
          </th>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  estudiante: {
    type: Object,
    required: true
  }
})

const promedio = computed(() => {
  const notas = props.estudiante.notas

  if (notas.length === 0) return 0

  const suma = notas.reduce((acum, nota) => acum + nota, 0)

  return suma / notas.length
})
</script>
