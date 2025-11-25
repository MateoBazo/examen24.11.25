const db = require('../config/database');

class NewsModel {
  static getAllNews(callback) {
    const query = 'SELECT * FROM noticias ORDER BY fecha DESC';
    db.query(query, callback);
  }

  static getNewsByCategory(category, callback) {
    const query = 'SELECT * FROM noticias WHERE categoria = ? ORDER BY fecha DESC';
    db.query(query, [category], callback);
  }

  static getNewsById(id, callback) {
    const query = 'SELECT * FROM noticias WHERE id = ?';
    db.query(query, [id], callback);
  }

  static createNews(newsData, callback) {
    const query = 'INSERT INTO noticias (titulo, contenido, categoria, imagen, fecha) VALUES (?, ?, ?, ?, NOW())';
    const valores = [
      newsData.titulo,
      newsData.contenido,
      newsData.categoria,
      newsData.imagen
    ];
    db.query(query, valores, callback);
  }
}

module.exports = NewsModel;