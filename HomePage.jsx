import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => (
  <div className="home">
    <h1 className="home-title">Интеллектуальная база знаний «Культурный гид»</h1>
    <p className="home-subtitle">
      Найдите экспонат по автору, эпохе или стилю либо задайте вопрос ИИ.
    </p>
    <div className="home-cards">
      <Link to="/chat" className="home-card">
        <div className="home-card-icon">💬</div>
        <div className="home-card-title">Чат с ИИ</div>
        <div className="home-card-text">Спросите, что посмотреть</div>
      </Link>
      <Link to="/exhibits" className="home-card">
        <div className="home-card-icon">🖼️</div>
        <div className="home-card-title">Экспонаты</div>
        <div className="home-card-text">Каталог работ</div>
      </Link>
    </div>
  </div>
);

export default HomePage;
