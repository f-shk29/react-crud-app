import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    qty: "",
    price: ""
  });
  const [editId, setEditId] = useState(null);
  const API_URL = "http://localhost:5000/products";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) { 
      await axios.put(`${API_URL}/${editId}`, product);
      setEditId(null);
    } else {
      await axios.post(API_URL, product);
    }
    setProduct({ name: "", qty: "", price: "" });
    fetchProducts();
  };

  const editProd = (prod) => {
    setProduct(prod);
    setEditId(prod.id);
  };

  const deleteProd = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchProducts();
  };

return (
  <div style={{ width: "80%", margin: "auto", textAlign: "center" }}>
    <h2 style={{ color: "purple", marginBottom: 25 }}>
      Product List with CRUD Operations</h2>

    <form onSubmit={handleSubmit} style={{ marginBottom: 30 }}>

      <input name="name" placeholder="Product Name" 
        value={product.name} onChange={handleChange} required/>

      <input name="qty" placeholder="Quantity"
        value={product.qty} onChange={handleChange} required/>

      <input name="price" placeholder="Price"
      value={product.price} onChange={handleChange} required/>

      <button type="submit"> 
        {editId ? "Update" : "Add"}
      </button>
    </form>

    <table
      border="1" cellPadding="10"
      style={{ margin: "auto", width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ background: "#e4d3d3" }}>
          <th>ID</th>
          <th>Name</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.qty}</td>
            <td>{p.price}</td>
            <td>
              <button onClick={() => editProd(p)}> Edit </button>
              <button onClick={() => deleteProd(p.id)}> Delete </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}
export default App;

