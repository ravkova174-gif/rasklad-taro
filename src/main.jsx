import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const cards = [
  { name: 'Шут', number: '0', meaning: 'Начало пути, открытость новому, свобода и доверие жизни.', symbol: '✧' },
  { name: 'Маг', number: 'I', meaning: 'Инициатива, личная сила, мастерство и способность действовать.', symbol: '☼' },
  { name: 'Верховная Жрица', number: 'II', meaning: 'Интуиция, внутреннее знание, тишина и наблюдение.', symbol: '☾' },
  { name: 'Императрица', number: 'III', meaning: 'Рост, созидание, чувственность и забота о важном.', symbol: '♕' },
  { name: 'Император', number: 'IV', meaning: 'Структура, ответственность, границы и устойчивость.', symbol: '♔' },
  { name: 'Иерофант', number: 'V', meaning: 'Традиции, обучение, ценности и поиск смысла.', symbol: '✺' },
  { name: 'Влюблённые', number: 'VI', meaning: 'Выбор, близость, согласие с собственными ценностями.', symbol: '♡' },
  { name: 'Колесница', number: 'VII', meaning: 'Движение, дисциплина, решительность и управление курсом.', symbol: '⚝' },
  { name: 'Сила', number: 'VIII', meaning: 'Мягкая смелость, выдержка и управление импульсами.', symbol: '∞' },
  { name: 'Отшельник', number: 'IX', meaning: 'Пауза, самостоятельный поиск и внутренняя ясность.', symbol: '☼' },
  { name: 'Колесо Фортуны', number: 'X', meaning: 'Перемены, циклы и обстоятельства, которые меняют направление.', symbol: '◉' },
  { name: 'Справедливость', number: 'XI', meaning: 'Баланс, честность, последствия и трезвая оценка.', symbol: '⚖' },
  { name: 'Повешенный', number: 'XII', meaning: 'Новый взгляд, ожидание и добровольная смена перспективы.', symbol: '◇' },
  { name: 'Смерть', number: 'XIII', meaning: 'Завершение этапа, трансформация и освобождение места новому.', symbol: '☽' },
  { name: 'Умеренность', number: 'XIV', meaning: 'Мера, восстановление, терпение и соединение противоположностей.', symbol: '⚗' },
  { name: 'Дьявол', number: 'XV', meaning: 'Привязанности, искушения и честный взгляд на ограничения.', symbol: '⛧' },
  { name: 'Башня', number: 'XVI', meaning: 'Разрушение непрочной конструкции и освобождение от иллюзий.', symbol: 'ϟ' },
  { name: 'Звезда', number: 'XVII', meaning: 'Надежда, вдохновение, обновление и доверие будущему.', symbol: '☆' },
  { name: 'Луна', number: 'XVIII', meaning: 'Неясность, чувства, воображение и необходимость проверять догадки.', symbol: '☾' },
  { name: 'Солнце', number: 'XIX', meaning: 'Ясность, жизненная энергия, открытость и радость.', symbol: '☀' },
  { name: 'Суд', number: 'XX', meaning: 'Переоценка, пробуждение и решение двигаться дальше.', symbol: '♢' },
  { name: 'Мир', number: 'XXI', meaning: 'Завершение, целостность, интеграция опыта и новый горизонт.', symbol: '✧' },
];

function App() {
  const [section, setSection] = useState('home');
  const [drawn, setDrawn] = useState([]);
  const [spread, setSpread] = useState(1);
  const [revealed, setRevealed] = useState(false);

  const drawCards = (count) => {
    const pool = [...cards];
    const result = [];
    while (result.length < count && pool.length) {
      const index = Math.floor(Math.random() * pool.length);
      result.push(pool.splice(index, 1)[0]);
    }
    setDrawn(result);
    setSpread(count);
    setRevealed(false);
    setSection('reading');
  };

  const nav = [
    ['home', 'Главная'],
    ['daily', 'Карта дня'],
    ['library', 'Значения карт'],
  ];

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" onClick={() => setSection('home')}><span className="brand-mark">✧</span><span>ARCANA <small>ПРОСТРАНСТВО ТАРО</small></span></a>
      <nav>{nav.map(([id, label]) => <button key={id} className={section === id ? 'nav-link active' : 'nav-link'} onClick={() => setSection(id)}>{label}</button>)}</nav>
      <button className="outline-button" onClick={() => drawCards(3)}>Начать расклад</button>
    </header>

    <main>
      {section === 'home' && <section className="hero">
        <div className="eyebrow"><span></span> ТВОЁ ПРОСТРАНСТВО ДЛЯ РАЗМЫШЛЕНИЙ</div>
        <h1>Ответы начинаются<br/><em>с правильного вопроса.</em></h1>
        <p className="hero-copy">Исследуй символы Таро, прислушайся к себе и посмотри на ситуацию под новым углом.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => drawCards(3)}>Сделать расклад <span>↗</span></button>
          <button className="text-button" onClick={() => setSection('library')}>Изучить карты <span>→</span></button>
        </div>
        <div className="hero-art" aria-label="Декоративная композиция из символов Таро">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="moon">☾</div><div className="star star-a">✦</div><div className="star star-b">✧</div>
          <div className="tarot-card card-back"><div className="card-frame"><span>✧</span><b>☾</b><span>✧</span></div></div>
          <div className="tarot-card card-front"><div className="card-frame"><small>XVII</small><b>☆</b><strong>THE STAR</strong></div></div>
        </div>
        <div className="hero-foot"><span>78 АРКАНОВ</span><span>·</span><span>СИМВОЛЫ И СМЫСЛЫ</span><span>·</span><span>ТВОЙ ВНУТРЕННИЙ ДИАЛОГ</span></div>
      </section>}

      {section === 'daily' && <section className="content-section">
        <div className="eyebrow"><span></span> ЕЖЕДНЕВНЫЙ РИТУАЛ</div>
        <h2>Карта <em>дня</em></h2>
        <p className="section-intro">Сформулируй намерение и открой карту как повод для размышления.</p>
        <button className="primary-button" onClick={() => drawCards(1)}>Вытянуть карту <span>↗</span></button>
      </section>}

      {section === 'library' && <section className="content-section">
        <div className="eyebrow"><span></span> БИБЛИОТЕКА АРКАНОВ</div>
        <h2>Символы и <em>значения</em></h2>
        <p className="section-intro">Первые 22 карты — Старшие Арканы. Полную колоду добавим следующим этапом.</p>
        <div className="card-grid">{cards.map(card => <article className="mini-card" key={card.number}><span>{card.number}</span><b>{card.symbol}</b><strong>{card.name}</strong><p>{card.meaning}</p></article>)}</div>
      </section>}

      {section === 'reading' && <section className="content-section reading">
        <div className="eyebrow"><span></span> ТВОЙ РАСКЛАД</div>
        <h2>{spread === 1 ? 'Карта дня' : 'Три точки зрения'}</h2>
        <p className="section-intro">{revealed ? 'Прочитай трактовки и используй их как подсказки для самостоятельного размышления.' : 'Карты выбраны. Открой их по очереди.'}</p>
        <div className="drawn-grid">{drawn.map((card, i) => <button className={revealed ? 'drawn-card revealed' : 'drawn-card'} key={card.number} onClick={() => setRevealed(true)}><div className="drawn-inner">{revealed ? <><small>{card.number}</small><b>{card.symbol}</b><strong>{card.name}</strong></> : <><b>✧</b><strong>ОТКРЫТЬ</strong></>}</div><span className="position">{spread === 1 ? 'ТВОЯ КАРТА' : ['ПРОШЛОЕ', 'НАСТОЯЩЕЕ', 'ВОЗМОЖНОЕ НАПРАВЛЕНИЕ'][i]}</span></button>)}</div>
        {revealed && <div className="meanings">{drawn.map(card => <article key={card.number}><h3>{card.name}</h3><p>{card.meaning}</p></article>)}</div>}
        <div className="reading-actions"><button className="primary-button" onClick={() => drawCards(spread)}>Новый расклад ↻</button><button className="text-button" onClick={() => setSection('home')}>На главную →</button></div>
        <p className="disclaimer">Таро здесь — инструмент символического осмысления, а не гарантированное предсказание будущего.</p>
      </section>}
    </main>
    <footer><span>ARCANA © 2026</span><span>СМЫСЛ РОЖДАЕТСЯ В ДИАЛОГЕ С СОБОЙ</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
