export default function ProductCard({ product }) {
  return (
    <div className="card">
      <h2>{product.name}</h2>

      <p className="category">{product.category}</p>
      <p className="price">${product.price}</p>

      <p className={product.inStock ? "in" : "out"}>
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>

      {product.inStock && <button className="btn">Buy Now</button>}
    </div>
  );
}
