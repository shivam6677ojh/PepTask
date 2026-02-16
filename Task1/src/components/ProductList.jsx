import React from "react";

const ProductList = ({ products, totalCount }) => {
    return (
        <div>
            <p>
                Showing {products.length} of {totalCount} products
            </p>

            {products.map((product) => (
                <p key={product.id}>
                    {product.name} - ₹{product.price}
                </p>
            ))}
        </div>
    );
};

export default ProductList;
