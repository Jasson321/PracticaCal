export const cursos = [
  { id: 101, nombre: 'Modelado Sistémico y Simulación', creditos: 4, docenteId: 1 },
  { id: 102, nombre: 'Investigación Operativa', creditos: 3, docenteId: 1 },
  { id: 103, nombre: 'Base de Datos II', creditos: 4, docenteId: 2 },
  { id: 104, nombre: 'Desarrollo Basado en Plataformas I', creditos: 4, docenteId: 3 }
];

export const docentes = [
  { id: 1, nombres: 'Fredy Flores', especialidad: 'Simulación de Sistemas', cursos: [101, 102] },
  { id: 2, nombres: 'Rosa Quispe', especialidad: 'Bases de Datos', cursos: [103] },
  { id: 3, nombres: 'Marco Apaza', especialidad: 'Desarrollo Web', cursos: [104] }
];

export const estudiantes = [
  { id: 1, nombres: 'Juana Mamani', cursoId: 101, notas: [14, 16, 12] },
  { id: 2, nombres: 'Luis Ccama', cursoId: 101, notas: [8, 10, 11] },
  { id: 3, nombres: 'Ana Huanca', cursoId: 103, notas: [17, 18, 15] },
  { id: 4, nombres: 'Pedro Yucra', cursoId: 104, notas: [13, 9, 12] },
  { id: 5, nombres: 'Rosa Chura', cursoId: 104, notas: [19, 20, 18] }
];
