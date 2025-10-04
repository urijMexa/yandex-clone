import React from 'react';

/**
 * Универсальный компонент-виджет для отображения различных блоков контента.
 * @param {object} props - Свойства компонента.
 * @param {string} props.title - Заголовок виджета.
 * @param {React.ReactNode} props.children - Содержимое виджета.
 */
const Widget = ({ title, children }) => {
    return (
        <div style={{ marginTop: '20px' }}>
            <h3>{title}</h3>
            {children}
        </div>
    );
};

export default Widget;
