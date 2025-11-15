
/*********************
        PASO FINAL
 ********************/

import express from 'express';
import connectDB from './config/dbConfig.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();  // ← Aquí “se crea la app”
const PORT = 3000;

//  bloque de configuración de EJS
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurar EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

import methodOverride from 'method-override';//etapa4

app.use(methodOverride('_method'));
// Middleware para parsear JSON
app.use(express.json());
//agregado en Etapa 3
app.use(express.urlencoded({ extended: true }));
// Usar las rutas
app.use('/api', superHeroRoutes);

// Redirigir raíz al dashboard
app.get('/', (req, res) => {
  res.redirect('/api/heroes/dashboard');
});

// Conexión y arranque del servidor
connectDB();
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});



