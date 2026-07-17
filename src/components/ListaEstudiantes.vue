<script setup>
defineProps({
  estudiantes: Array
})

const emit = defineEmits(["seleccionar-estudiante"])
</script>

<template>

<div v-if="estudiantes.length">

<table class="table table-hover">

<thead>

<tr>

<th>Estudiante</th>
<th>Cantidad de notas</th>

</tr>

</thead>

<tbody>

<tr
v-for="estudiante in estudiantes"
:key="estudiante.id"
@click="emit('seleccionar-estudiante', estudiante)"
style="cursor:pointer"
>

<td>{{ estudiante.nombres }}</td>

<td>{{ estudiante.notas.length }}</td>

</tr>

</tbody>

</table>

</div>

<div
v-else
class="alert alert-warning"
>

No hay estudiantes matriculados en este curso.

</div>

</template>
