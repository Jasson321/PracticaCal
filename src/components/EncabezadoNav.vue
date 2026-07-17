<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">

      <RouterLink class="navbar-brand" to="/">
        Panel Académico
      </RouterLink>

      <div class="navbar-nav">

        <RouterLink
          to="/"
          class="nav-link"
          active-class="active"
        >
          Cursos
        </RouterLink>

        <RouterLink
          to="/estudiantes"
          class="nav-link"
          active-class="active"
        >
          Estudiantes
        </RouterLink>

        <RouterLink
          to="/docentes"
          class="nav-link"
          active-class="active"
        >
          Docentes
        </RouterLink>

      </div>

    </div>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.active{
    font-weight: bold;
    background-color: #0d6efd;
    color: white !important;
    border-radius: 5px;
}
</style>
