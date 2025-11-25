const NewsModel = require('../models/newsModel');

class NewsController {
  static getNews(req, res) {
    const { categoria } = req.query;
    
    if (categoria) {
      NewsModel.getNewsByCategory(categoria, (err, results) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json(results);
      });
    } else {
      NewsModel.getAllNews((err, results) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json(results);
      });
    }
  }

  static getNewsDetail(req, res) {
    const { id } = req.params;
    
    NewsModel.getNewsById(id, (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      if (results.length === 0) {
        return res.status(404).json({ error: 'Noticia no encontrada' });
      }
      res.json(results[0]);
    });
  }

  static createNews(req, res) {
    const { titulo, contenido, categoria, imagen } = req.body;
    
    if (!titulo || !contenido || !categoria || !imagen) {
      return res.status(400).json({ 
        error: 'Faltan datos requeridos. Se necesita: titulo, contenido, categoria e imagen' 
      });
    }

    const newsData = {
      titulo,
      contenido,
      categoria,
      imagen
    };
    
    NewsModel.createNews(newsData, (err, results) => {
      if (err) {
        console.error('Error al crear noticia:', err);
        return res.status(500).json({ error: 'Error al crear la noticia' });
      }
      
      res.status(201).json({ 
        id: results.insertId, 
        ...newsData,
        fecha: new Date().toISOString()
      });
    });
  }
}

module.exports = NewsController;