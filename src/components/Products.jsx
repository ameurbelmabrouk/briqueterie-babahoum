import React from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './Products.css';

const Products = () => {
  return (
    <section id="products" className="products">
      <div className="products-container">
        <div className="products-header">
          <span className="section-tag">Notre Gamme</span>
          <h2 className="section-title">
            <span>Produits de</span>
            <span className="highlight">haute qualité</span>
          </h2>
          <p className="section-description">
            Une gamme complète de briques et hourdis répondant aux normes 
            internationales pour tous vos projets de construction
          </p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="logistics-section">
          <h3 className="logistics-title">Spécifications Logistiques</h3>
          <div className="table-wrapper">
            <table className="logistics-table">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Dimensions</th>
                  <th>Poids (kg)</th>
                  <th>Pièces/Palette</th>
                  <th>Palettes/Semi</th>
                  <th>Pièces/Semi</th>
                  <th>Poids Semi (T)</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="product-name-cell">
                      <div className="cell-content">
                        <span className="product-name">{product.name}</span>
                        <span className="product-holes">{product.holes} trous</span>
                      </div>
                    </td>
                    <td>{product.dimensions}</td>
                    <td className="number-cell">{product.weight.toFixed(1)}</td>
                    <td className="number-cell">{product.piecesPerPalette}</td>
                    <td className="number-cell">{product.palettesPerSemi}</td>
                    <td className="number-cell">{product.piecesPerSemi.toLocaleString()}</td>
                    <td className="number-cell highlight">{product.semiWeight.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
