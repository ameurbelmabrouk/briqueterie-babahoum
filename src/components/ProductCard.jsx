import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, index }) => {
  return (
    <div className="product-card" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="product-visual">
        <div className="brick-illustration">
          {[...Array(product.holes)].map((_, i) => (
            <div key={i} className="brick-hole"></div>
          ))}
        </div>
        <div className="product-badge">{product.holes} trous</div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-dimensions">{product.dimensions}</div>
        
        <div className="product-specs">
          <div className="spec-item">
            <span className="spec-label">Largeur</span>
            <span className="spec-value">{product.width} cm</span>
          </div>
          <div className="spec-divider"></div>
          <div className="spec-item">
            <span className="spec-label">Hauteur</span>
            <span className="spec-value">{product.height} cm</span>
          </div>
          <div className="spec-divider"></div>
          <div className="spec-item">
            <span className="spec-label">Longueur</span>
            <span className="spec-value">{product.length} cm</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
