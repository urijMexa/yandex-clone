import React from 'react';

/**
 * Компонент, содержащий логотип, категории поиска и строку поиска.
 */
const SearchBlock = ({ categories }) => {
    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                <img
                    src="https://via.placeholder.com/100x40.png?text=Лого"
                    alt="logo"
                    style={{ marginRight: '20px' }}
                />
                <div style={{ display: 'flex' }}>
                    {categories.map((category, index) => (
                        <a key={index} href={category.link} style={{ marginRight: '10px' }}>{category.name}</a>
                    ))}
                </div>
            </div>
            <div style={{ display: 'flex' }}>
                <input type="text" style={{ flexGrow: 1, padding: '10px' }} />
                <button style={{ padding: '10px 20px' }}>Найти</button>
            </div>
            <p>Найдётся всё. Например, <a href="#">фаза луны сегодня</a></p>
        </div>
    );
};

export default SearchBlock;
