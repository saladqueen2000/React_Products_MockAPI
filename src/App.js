import logo from "./logo.svg";
import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  function ProductList() {
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);

    useEffect(() => {
      axios
        .get("https://fakestoreapi.com/products")
        .then((res) => {
          setAllProducts(res.data); // Store the original, unfiltered list
          setProducts(res.data); // Initially display all products
        })
        .catch((err) => console.error(err));
    }, []);

    useEffect(() => {
      if (search === "") {
        setProducts(allProducts);
      } else {
        const searchedProducts = allProducts.filter(
          (e) =>
            e.title.toLowerCase().includes(search.toLowerCase()) ||
            e.category.toLowerCase().includes(search.toLowerCase())
        );
        setProducts(searchedProducts);
      }
    }, [search, allProducts]);

    return (
      <div>
        <header>
          <div className="search-bar">
            <label>Search: </label>
            <input
              type="text"
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            ></input>
          </div>
        </header>

        <div className="item-list">
          {products.map((p) => (
            <div className="item" key={p.id}>
              <div className="image-container">
                <img src={p.image} />
              </div>
              <div className="item_info">
                <div style={{ marginBottom: "10px" }}>
                  <p style={{ fontWeight: 1000 }}>{p.title}</p>
                </div>
                <div style={{ gap: "20px", marginTop: "10px" }}>
                  <p>
                    <i>{p.category}</i>
                  </p>
                  <span style={{ color: "gray" }}>{p.description}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <ProductList />;
}

export default App;
