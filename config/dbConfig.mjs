/*********************
        PASO 1
 ********************/

import mongoose from 'mongoose';


const MONGO_URI = 'mongodb+srv://Grupo-07:grupo07@cursadanodejs.ls9ii.mongodb.net/Node-js?retryWrites=true&w=majority';

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(' Conexión exitosa a MongoDB');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
  }
}

// Exportación por defecto
export default connectDB;

