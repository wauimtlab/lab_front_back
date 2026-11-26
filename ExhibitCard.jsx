import { Link } from 'react-router-dom';
import './ExhibitCard.css';

const ExhibitCard = ({ exhibit }) => (
  <Link to={`/exhibits/${exhibit.id}`} className="exhibit-card">
    <h3 className="exhibit-card-title">{exhibit.name}</h3>
    <div className="exhibit-card-meta">
      {exhibit.author} • {exhibit.year} • {exhibit.style}
    </div>
    <div className="exhibit-card-themes">
      {exhibit.themes.slice(0, 3).map((t) => (
        <span key={t} className="exhibit-card-tag">{t}</span>
      ))}
      {exhibit.themes.length > 3 && (
        <span className="exhibit-card-more">+{exhibit.themes.length - 3}</span>
      )}
    </div>
    <div className="exhibit-card-museum">🏛️ {exhibit.museum}</div>
  </Link>
);

export default ExhibitCard;
