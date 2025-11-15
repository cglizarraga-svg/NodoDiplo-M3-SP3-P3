/*********************
   CONTROLADOR
*********************/

import { 
  crearSuperheroe,
  actualizarSuperheroe,
  eliminarSuperheroePorNombre,
  obtenerTodosLosSuperheroes,
  obtenerSuperheroePorId,
  borrarSuperheroePorId
} from '../services/superheroesService.mjs';

import { renderizarSuperheroe } from '../views/responseView.mjs';

/* ============================
      CREAR SUPERHÉROE
=============================== */
export async function crearSuperheroeController(req, res) {
  try {
    const datos = req.body;

    const errores = [];

    if (!datos.nombreSuperHeroe) errores.push("El nombre del superhéroe es obligatorio.");
    if (!datos.nombreReal) errores.push("El nombre real es obligatorio.");
    if (!datos.edad) errores.push("La edad es obligatoria.");

    if (errores.length > 0) {
      return res.status(400).json({ mensaje: "Datos inválidos", errores });
    }

    const creado = await crearSuperheroe(datos);
    res.status(201).json(renderizarSuperheroe(creado));

  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear superhéroe", error: error.message });
  }
}

/* ============================
      OBTENER TODOS (VISTA)
=============================== */
export async function obtenerTodosLosSuperheroesController(req, res) {
  try {
    const heroes = await obtenerTodosLosSuperheroes();
    res.render('dashboard', { heroes });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener", error: error.message });
  }
}

/* ============================
      AGREGAR SUPERHÉROE
=============================== */
export async function agregarSuperheroeController(req, res) {
  try {
    const datos = req.body;

    const nuevoHeroe = {
      nombreSuperHeroe: datos.nombreSuperHeroe.trim(),
      nombreReal: datos.nombreReal.trim(),
      edad: parseInt(datos.edad),
      planetaOrigen: datos.planetaOrigen.trim(),
      debilidad: datos.debilidad?.trim(),
      poderes: datos.poderes.split(',').map(p => p.trim()),
      aliados: datos.aliados.split(',').map(a => a.trim()),
      enemigos: datos.enemigos.split(',').map(e => e.trim())
    };

    await crearSuperheroe(nuevoHeroe);
    res.redirect('/api/heroes/dashboard');

  } catch (error) {
    res.status(500).send("Error al agregar superhéroe");
  }
}

/* ============================
      EDITAR SUPERHÉROE (FORM)
=============================== */
export async function editarSuperheroeController(req, res) {
  try {
    const { id } = req.params;

    const datosActualizados = {
      nombreSuperHeroe: req.body.nombreSuperHeroe.trim(),
      nombreReal: req.body.nombreReal.trim(),
      edad: parseInt(req.body.edad),
      planetaOrigen: req.body.planetaOrigen.trim(),
      debilidad: req.body.debilidad?.trim(),
      poderes: req.body.poderes.split(',').map(p => p.trim()),
      aliados: req.body.aliados.split(',').map(a => a.trim()),
      enemigos: req.body.enemigos.split(',').map(e => e.trim())
    };

    await actualizarSuperheroe(id, datosActualizados);

    res.redirect('/api/heroes/dashboard');

  } catch (error) {
    res.status(500).send("Error al actualizar");
  }
}

/* ============================
      ELIMINAR POR NOMBRE (JSON)
=============================== */
export async function eliminarSuperheroePorNombreController(req, res) {
  try {
    const { nombreSuperHeroe } = req.params;

    const eliminado = await eliminarSuperheroePorNombre(nombreSuperHeroe);

    if (!eliminado) {
      return res.status(404).json({ mensaje: "No encontrado" });
    }

    res.json(renderizarSuperheroe(eliminado));

  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar", error: error.message });
  }
}

/* ============================
      ELIMINAR POR ID (JSON + DASHBOARD)
=============================== */
export async function eliminarSuperheroeController(req, res) {
  try {
    const { id } = req.params;
    const eliminado = await borrarSuperheroePorId(id);

    if (!eliminado) {
      return res.status(404).json({ mensaje: "Superhéroe no encontrado" });
    }

    // Si la petición viene desde el dashboard (GET)
    if (req.headers.accept?.includes("text/html")) {
      return res.redirect('/api/heroes/dashboard');
    }

    // Si viene desde Postman / JSON
    res.json({
      mensaje: "Superhéroe eliminado correctamente",
      heroe: renderizarSuperheroe(eliminado)
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al eliminar superhéroe",
      error: error.message
    });
  }
}