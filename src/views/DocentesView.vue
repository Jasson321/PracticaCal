<script setup>
import { ref } from "vue"
import { docentes, cursos } from "@/data/datos.js"

const docenteSeleccionado = ref(null)

function seleccionarDocente(docente){
    docenteSeleccionado.value = docente
}

function obtenerCurso(idCurso){

    const curso = cursos.find(c=>c.id===idCurso)

    return curso ? curso.nombre : ""

}
</script>

<template>

<table class="table table-hover">

<thead>

<tr>

<th>Docente</th>
<th>Especialidad</th>
<th>Cursos</th>

</tr>

</thead>

<tbody>

<tr
v-for="docente in docentes"
:key="docente.id"
@click="seleccionarDocente(docente)"
style="cursor:pointer"
>

<td>{{ docente.nombres }}</td>

<td>{{ docente.especialidad }}</td>

<td>{{ docente.cursos.length }}</td>

</tr>

</tbody>

</table>

<div v-if="docenteSeleccionado">

<h4>

Cursos que dicta {{ docenteSeleccionado.nombres }}

</h4>

<ul>

<li
v-for="idCurso in docenteSeleccionado.cursos"
:key="idCurso"
>

{{ obtenerCurso(idCurso) }}

</li>

</ul>

</div>

</template>
