import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from './productsSlice';

const HighlightText = ({ text, searchTerm }) => {
    if (!searchTerm.trim()) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) =>
        regex.test(part)
            ? <span key={index} className="highlight">{part}</span>
            : part
    );
};

const ProductCard = ({ product, searchTerm }) => (
    <div className="product-card">
        <h3>
            <HighlightText text={product.title} searchTerm={searchTerm} />
        </h3>
        <p>
            <HighlightText text={product.description} searchTerm={searchTerm} />
        </p>
        <div className="product-details">
            <span>${product.price}</span>
            <span>{product.category}</span>
        </div>
    </div>
);

const ProductList = () => {
    const dispatch = useDispatch();
    const { items, searchTerm, status } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts(searchTerm));
    }, [dispatch, searchTerm]);

    if (status === 'loading') {
        return <div className="loader"></div>;
    }

    if (status === 'failed') {
        return <div className="error">Error fetching products.</div>;
    }

    return (
        <div>
            {items.length > 0 ? (
                <div className="product-grid">
                    {items.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            searchTerm={searchTerm}
                        />
                    ))}
                </div>
            ) : (
                <div className="no-products">
                    <h3>No products found</h3>
                    <p>Try a different search term</p>
                </div>
            )}
        </div>
    );
};

export default ProductList;
