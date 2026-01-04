import { useEffect, useState } from "react";

function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const filteredProducts = products
    .filter((p) => {
      const matchSearch = p.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory = category === "all" || p.category === category;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      return 0;
    });

  return (
    <div>
      <h2>Products</h2>

      <input
        placeholder="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        {[...new Set(products.map((p) => p.category))].map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort by Price</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>

      <button
        onClick={() => {
          setSearch("");
          setCategory("all");
          setSort("");
        }}
      >
        Clear Filters
      </button>

      {filteredProducts.length === 0 && <p>No products found</p>}

      {filteredProducts.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}
        >
          <strong>{product.title}</strong>
          <p>Price: ₹{product.price}</p>
          <p>{product.stock > 0 ? "In Stock" : "Out of Stock"}</p>
          <button
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
