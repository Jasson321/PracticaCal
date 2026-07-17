<template>
  <form @submit.prevent="registrarNota">

    <div class="mb-3">
      <label class="form-label">Nueva nota</label>

      <input
        type="number"
        class="form-control"
        v-model.number="nota"
        min="0"
        max="20"
      >
    </div>

    <button class="btn btn-primary">
      Registrar nota
    </button>

    <p
      v-if="error"
      class="text-danger mt-2"
    >
      {{ error }}
    </p>

  </form>
</template>

<script setup>
import { ref } from "vue"

const emit = defineEmits(["nota-registrada"])

const nota = ref(null)
const error = ref("")

function registrarNota() {

  error.value = ""

  if (nota.value < 0 || nota.value > 20 || nota.value === null) {
    error.value = "La nota debe estar entre 0 y 20."
    return
  }

  emit("nota-registrada", nota.value)

  nota.value = null
}
</script>
