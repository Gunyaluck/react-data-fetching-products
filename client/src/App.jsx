import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

const getProducts = async () => {
  try {
    const response = await axios.get("http://localhost:4001/products");
    setProducts(response.data.data);
    setLoading(false);
  } catch (error) {
    console.error("Error fetching products:", error);
    setLoading(false);
    setError(error.message);
  } finally {
    setLoading(false);
  }
}

const deleteProduct = async (id) => {
  await axios.delete(`http://localhost:4001/products/${id}`);
  getProducts();
}

useEffect(() => {
  getProducts();
}, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {loading ? <h1>Loading...</h1> : error ? <h1>Error: {error}</h1> : products.map((product) => (
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img src={product.image} alt="some product" width="350" height="350" />
            </div>
            <div className="product-detail">
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price} Baht</h2>
              <p>Product description: {product.description}</p>
            </div>
            <button className="delete-button" onClick={() => deleteProduct(product.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
