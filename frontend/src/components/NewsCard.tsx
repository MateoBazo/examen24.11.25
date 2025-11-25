import './NewsCard.css';
import type { News } from '../services/api';

interface NewsCardProps {
  news: News;
  onClick: () => void;
}

const NewsCard = ({ news, onClick }: NewsCardProps) => {
  return (
    <div className="news-card" onClick={onClick}>
      <img src={news.imagen} alt={news.titulo} className="news-image" />
      <div className="news-content">
        <span className="news-category">{news.categoria}</span>
        <h3 className="news-title">{news.titulo}</h3>
        <p className="news-excerpt">{news.contenido.substring(0, 100)}...</p>
        <span className="news-date">{new Date(news.fecha).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default NewsCard;