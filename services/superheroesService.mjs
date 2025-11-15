
/*********************
    SUPERHERO SERVICE
*********************/

import superHeroRepository from '../repositories/SuperHeroRepository.mjs';

// Obtener todos
export async function obtenerTodosLosSuperheroes() {
  return await superHeroRepository.obtenerTodos();
}

// Obtener uno por ID  🔹 NUEVO
export async function obtenerSuperheroePorId(id) {
  return await superHeroRepository.obtenerPorId(id);
}

// Crear
export async function crearSuperheroe(datos) {
  return await superHeroRepository.crear(datos);
}

// Actualizar
export async function actualizarSuperheroe(id, datos) {
  return await superHeroRepository.actualizar(id, datos);
}

// Eliminar por nombre  🔹 CORREGIDO
export async function eliminarSuperheroePorNombre(nombreSuperHeroe) {
  return await superHeroRepository.eliminarPorNombre(nombreSuperHeroe);
}