import React from 'react';

/**
 * Компонент рекламного баннера.
 */
const AdBanner = ({ imgSrc, link }) => {
    return (
        <div>
            <a href={link}>
                <img src={imgSrc} alt="Advertisement" style={{ width: '100%' }} />
            </a>
        </div>
    );
};

export default AdBanner;
