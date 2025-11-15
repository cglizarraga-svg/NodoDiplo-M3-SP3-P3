/*********************
   REPOSITORIO — SuperHeroRepository
*********************/

import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {

  // Buscar por ID 
  async obtenerPorId(id) {
    return await SuperHero.findById(id);
  }

  // Obtener todos 
  async obtenerTodos() {
    return await SuperHero.find({});
  }

  // Buscar por atributo (dinámico)
  async buscarPorAtributo(atributo, valor) {
    const filtro = {};
    filtro[atributo] = { $regex: new RegExp(valor, 'i') };
    return await SuperHero.find(filtro);
  }

  // Obtener mayores de 30 años
  async obtenerMayoresDe30() {
    return await SuperHero.find({ edad: { $gt: 30 } });
  }

  // Crear superhéroe
  async crear(documento) {
    const nuevo = new SuperHero(documento);
    return await nuevo.save();
  }

  // Actualizar por ID
  async actualizar(id, datosActualizados) {
    return await SuperHero.findByIdAndUpdate(id, datosActualizados, { new: true });
  }

  // Borrar por ID
  async borrarPorId(id) {
    return await SuperHero.findByIdAndDelete(id);
  }

  // 🔹 CORREGIDO → eliminarPorNombre
  async eliminarPorNombre(nombre) {
    return await SuperHero.findOneAndDelete({
      nombreSuperHeroe: { $regex: new RegExp(`^${nombre}$`, 'i') }
    });
  }
}

export default new SuperHeroRepository();
