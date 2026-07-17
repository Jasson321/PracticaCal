import { createRouter, createWebHistory } from "vue-router";

import CursosView from "@/views/CursosView.vue";
import EstudiantesView from "@/views/EstudiantesView.vue";
import DocentesView from "@/views/DocentesView.vue";

const routes = [
  {
    path: "/",
    component: CursosView
  },
  {
    path: "/estudiantes",
    component: EstudiantesView
  },
  {
    path: "/docentes",
    component: DocentesView
  }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
