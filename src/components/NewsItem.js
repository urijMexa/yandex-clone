import React from 'react';

/**
 * Компонент для отображения одной новости в списке.
 * @param {object} props - Свойства компонента.
 * @param {string} props.icon - URL иконки для новости.
 * @param {string} props.text - Текст новости.
 * @param {string} props.link - URL ссылки на новость.
 */
const NewsItem = ({ icon, text, link }) => {
    return (
        <li style={{ display: 'flex', alignItems: 'center', marginBottom: '5px' }}>
            <img src={icon} alt="icon" style={{ width: '16px', height: '16px', marginRight: '8px' }} />
            <a href={link}>{text}</a>
        </li>
    );
};

export default NewsItem;
