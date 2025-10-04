import React from 'react';
import './App.css';
import NewsBlock from './components/NewsBlock';
import PromoBlock from './components/PromoBlock';
import SearchBlock from './components/SearchBlock';
import AdBanner from './components/AdBanner';
import Widget from './components/Widget';

function App() {
  const newsData = [
    { icon: 'https://via.placeholder.com/16', text: 'Путин упростил получение автомобильных номеров', link: '#' },
    { icon: 'https://via.placeholder.com/16', text: 'В команде Зеленского раскрыли план реформ на Украине', link: '#' },
    { icon: 'https://via.placeholder.com/16', text: '«Турпомощь» прокомментировала гибель десятков россиян', link: '#' },
  ];

  const currencyRates = [
    { currency: 'USD MOEX', value: '63,52', change: '+0,09', link: '#' },
    { currency: 'EUR MOEX', value: '70,86', change: '+0,14', link: '#' },
    { currency: 'НЕФТЬ', value: '64,90', change: '+1,63%', link: '#' },
  ];

  const searchCategories = [
    { name: 'Видео', link: '#' },
    { name: 'Картинки', link: '#' },
    { name: 'Новости', link: '#' },
    { name: 'Карты', link: '#' },
  ];

  return (
      <div className="app">
        <section className="top-section">
          <div className="news-column" style={{width: '65%'}}>
            <NewsBlock news={newsData} rates={currencyRates} />
          </div>
          <div className="promo-column">
            <PromoBlock
                imgSrc="https://via.placeholder.com/80"
                title="Работа над ошибками"
                description="Смотрите на Яндексе и запоминайте"
                link="#"
            />
          </div>
        </section>

        <section>
          <SearchBlock categories={searchCategories} />
        </section>

        <section>
          <AdBanner
              imgSrc="https://via.placeholder.com/900x120.png?text=Форсаж:+Хоббс+и+Шоу"
              link="#"
          />
        </section>

        <section className="bottom-section">
          <Widget title="Погода">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img src="https://via.placeholder.com/48" alt="weather icon" />
              <span style={{ fontSize: '2em', marginLeft: '10px' }}>+17°</span>
              <div style={{ marginLeft: '10px' }}>
                <div>Утром +17,</div>
                <div>днём +20</div>
              </div>
            </div>
          </Widget>
          <Widget title="Посещаемое">
            <ul>
              <li><strong>Недвижимость</strong> — о сталинках</li>
              <li><strong>Маркет</strong> — люстры и светильники</li>
              <li><strong>Авто.ру</strong> — привод 4x4 до 500 000</li>
            </ul>
          </Widget>
          <Widget title="Эфир">
            <ul>
              <li>Управление как искусство</li>
              <li>Ночь. Мир в это время</li>
              <li>Андрей Возн...</li>
            </ul>
          </Widget>
        </section>
      </div>
  );
}

export default App;
