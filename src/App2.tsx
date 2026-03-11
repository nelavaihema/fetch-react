import { useState, useEffect } from "react";
import "./App.css";

interface ProductType {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}

function App() {
  // Store products
  const [products, setProducts] = useState<ProductType[]>([]);

  // Loading state
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        const data: ProductType[] = await response.json();

        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching products");
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>

      {loading ? (
        <p>Loading your gallery please wait...</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img
                src={product.image}
                alt={product.title}
                className="image"
              />

              <h3>{product.title}</h3>

              <p>₹ {product.price}</p>

              <p>{product.description}</p>

              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;