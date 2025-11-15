/*********************
    RUTAS SUPERHÉROES
*********************/

import express from 'express';

import {
  crearSuperheroeController,
  actualizarSuperheroeController,
  eliminarSuperheroePorNombreController,
  obtenerTodosLosSuperheroesController,
  agregarSuperheroeController,
  editarSuperheroeController,
  eliminarSuperheroeController
} from '../controllers/superheroesController.mjs';

import superHeroRepository from '../repositories/SuperHeroRepository.mjs';

const router = express.Router();

/****************************************
 *              DASHBOARD
 ****************************************/
router.get('/heroes/dashboard', obtenerTodosLosSuperheroesController);

/****************************************
 *              AGREGAR
 ****************************************/
router.get('/heroes/agregar', (req, res) => res.render('addSuperhero'));
router.post('/heroes/agregar', agregarSuperheroeController);

/****************************************
 *              EDITAR
 ****************************************/

// Mostrar formulario con datos precargados
router.get('/heroes/:id/editar', async (req, res) => {
  try {
    const { id } = req.params;

    const hero = await superHeroRepository.obtenerPorId(id);

    if (!hero) return res.status(404).send("Superhéroe no encontrado");

    res.render('editSuperhero', { hero });

  } catch (error) {
    res.status(500).send("Error al cargar formulario de edición");
  }
});

// Guardar cambios (llama al controlador separado)
router.post('/heroes/:id/editar', editarSuperheroeController);

/****************************************
 *              ELIMINAR (Vista)
 ****************************************/

// Eliminar desde el dashboard (método GET con confirmación en el frontend)
router.get('/heroes/:id/eliminar', async (req, res) => {
  try {
    const { id } = req.params;

    const { borrarSuperheroePorId } = await import('../services/superheroesService.mjs');
    await borrarSuperheroePorId(id);

    res.redirect('/api/heroes/dashboard');

  } catch (error) {
    res.status(500).send("Error al eliminar superhéroe");
  }
});

/****************************************
 *              API JSON
 ****************************************/

// Obtener todos
router.get('/heroes', obtenerTodosLosSuperheroesController);

// Crear
router.post('/heroes', crearSuperheroeController);

// Actualizar JSON (PUT)
router.put('/heroes/:id', actualizarSuperheroeController);

// Eliminar por NOMBRE
router.delete('/heroes/nombre/:nombreSuperHeroe', eliminarSuperheroePorNombreController);

// Eliminar por ID (API REST)
router.delete('/heroes/:id', eliminarSuperheroeController);

export default router;