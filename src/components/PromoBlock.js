import React from 'react';

/**
 * Промо-блок справа от новостей.
 */
const PromoBlock = ({ imgSrc, title, link, description }) => {
    return (
        <div>
            <img src={imgSrc} alt="promo" style={{ width: '80px', borderRadius: '50%' }}/>
            <h4><a href={link}>{title}</a></h4>
            <p style={{ color: 'gray' }}>{description}</p>
        </div>
    );
};

export default PromoBlock;
