<script setup>
import TarjetaCurso from "@/components/TarjetaCurso.vue"
import { cursos, docentes } from "@/data/datos"

function obtenerNombreDocente(docenteId) {
  const docente = docentes.find(d => d.id === docenteId)
  return docente ? docente.nombres : "Sin docente"
}
</script>

<template>
  <div class="container">
    <div class="row">

      <div
        class="col-md-4 mb-3"
        v-for="curso in cursos"
        :key="curso.id"
      >
        <TarjetaCurso
          :nombre="curso.nombre"
          :creditos="curso.creditos"
          :nombreDocente="obtenerNombreDocente(curso.docenteId)"
        />
      </div>

    </div>
  </div>
</template>
