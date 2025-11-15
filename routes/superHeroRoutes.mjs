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

/*************** DASHBOARD ***************/
router.get('/heroes/dashboard', obtenerTodosLosSuperheroesController);

/*************** AGREGAR ***************/
router.get('/heroes/agregar', (req, res) => res.render('addSuperhero'));
router.post('/heroes/agregar', agregarSuperheroeController);

/*************** EDITAR ***************/
router.get('/heroes/:id/editar', async (req, res) => {
  try {
    const { id } = req.params;
    const hero = await superHeroRepository.obtenerPorId(id);
    if (!hero) return res.status(404).send("Superhéroe no encontrado");
    res.render('editSuperhero', { hero });
  } catch {
    res.status(500).send("Error al cargar formulario");
  }
});

router.post('/heroes/:id/editar', editarSuperheroeController);

/*************** ELIMINAR DESDE DASHBOARD (GET) ***************/
router.get('/heroes/:id/eliminar', eliminarSuperheroeController);

/*************** API JSON ***************/
router.get('/heroes', obtenerTodosLosSuperheroesController);
router.post('/heroes', crearSuperheroeController);
router.put('/heroes/:id', actualizarSuperheroeController);
router.delete('/heroes/nombre/:nombreSuperHeroe', eliminarSuperheroePorNombreController);

/*************** DELETE /heroes/:id (JSON) ***************/
router.delete('/heroes/:id', eliminarSuperheroeController);

export default router;