<script setup>
import { ref, computed } from "vue"
import { cursos, estudiantes } from "@/data/datos"

import ListaEstudiantes from "@/components/ListaEstudiantes.vue"
import TablaNotas from "@/components/TablaNotas.vue"
import FormularioNota from "@/components/FormularioNota.vue"

const cursoSeleccionado = ref("")
const estudianteSeleccionado = ref(null)

const estudiantesCurso = computed(() => {
  return estudiantes.filter(
    e => e.cursoId == cursoSeleccionado.value
  )
})

function seleccionarEstudiante(estudiante){
  estudianteSeleccionado.value = estudiante
}

function agregarNota(nota){
  estudianteSeleccionado.value.notas.push(nota)
}
</script>

<template>

<select
    class="form-select mb-3"
    v-model="cursoSeleccionado"
>

<option value="">
Seleccione un curso
</option>

<option
    v-for="curso in cursos"
    :key="curso.id"
    :value="curso.id"
>

{{ curso.nombre }}

</option>

</select>

<ListaEstudiantes
    :estudiantes="estudiantesCurso"
    @seleccionar-estudiante="seleccionarEstudiante"
/>

<div v-if="estudianteSeleccionado">

<TablaNotas
    :estudiante="estudianteSeleccionado"
/>

<FormularioNota
    @nota-registrada="agregarNota"
/>

</div>

</template>
