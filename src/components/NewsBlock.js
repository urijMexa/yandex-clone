import React from 'react';
import NewsItem from './NewsItem';

/**
 * Блок, содержащий список новостей и курсы валют.
 */
const NewsBlock = ({ news, rates }) => {
    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <h3><a href="#">Сейчас в СМИ</a></h3>
                <span style={{ marginLeft: '10px', color: 'gray' }}>в Германии</span>
                <a href="#" style={{ marginLeft: '10px', color: 'gray' }}>Рекомендуем</a>
            </div>
            <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                {news.map((item, index) => (
                    <NewsItem key={index} {...item} />
                ))}
            </ul>
            <div style={{ display: 'flex' }}>
                {rates.map((rate, index) => (
                    <div key={index} style={{ marginRight: '15px' }}>
                        <strong><a href={rate.link}>{rate.currency}</a></strong>
                        <span> {rate.value}</span>
                        <span style={{ color: 'gray' }}> {rate.change}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsBlock;
