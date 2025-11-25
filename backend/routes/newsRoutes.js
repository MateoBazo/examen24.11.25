const express = require('express');
const router = express.Router();
const NewsController = require('../controllers/newsController');

// Obtener todas las noticias o por categoría
router.get('/news', NewsController.getNews);

// Obtener una noticia específica
router.get('/news/:id', NewsController.getNewsDetail);

// Crear nueva noticia
router.post('/news', NewsController.createNews);

module.exports = router;