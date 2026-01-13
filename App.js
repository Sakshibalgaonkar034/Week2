import React, { useState } from 'react';

export default function App() {
  // 1. Initial Data
  const [products, setProducts] = useState([
    { id: 1, name: 'Samsung Galaxy', quantity: 1, price: 15000 },
    { id: 2, name: 'JBL Speakers', quantity: 2, price: 10000 },
    { id: 3, name: 'Boat Watch', quantity: 3, price: 2000 }
  ]);

  // 2. State for Inputs
  const [name, setName] = useState('');
  const [qty, setQty] = useState(1); // Default quantity to 1
  const [price, setPrice] = useState('');
  const [editId, setEditId] = useState(null);

  // 3. Handle Form Submission (Add or Update)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      // Logic to Update existing item
      const updatedList = products.map((p) =>
        p.id === editId ? { id: editId, name, quantity: Number(qty), price: Number(price) } : p
      );
      setProducts(updatedList);
      setEditId(null);
    } else {
      // Logic to Add new item
      const newProduct = { 
        id: Date.now(), 
        name, 
        quantity: Number(qty), 
        price: Number(price) 
      };
      setProducts([...products, newProduct]);
    }

    // Reset Form
    setName(''); setQty(1); setPrice('');
  };

  // 4. Delete Function
  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  // 5. Fill Form for Editing
  const startEdit = (p) => {
    setEditId(p.id);
    setName(p.name);
    setQty(p.quantity);
    setPrice(p.price);
  };

  return (
    <div style={styles.container}>
      <h2 style={{ color: '#333' }}>Product Management System</h2>

      {/* Input Section */}
      <div style={styles.card}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            style={styles.input}
            placeholder="Product Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          
          {/* Quantity Selector Dropdown */}
          <select 
            style={styles.input} 
            value={qty} 
            onChange={(e) => setQty(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>

          <input 
            style={styles.input}
            placeholder="Price (Rs)" 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
          />
          <button type="submit" style={styles.btnMain}>
            {editId ? 'Save Update' : 'Add Product'}
          </button>
        </form>
      </div>

      {/* Table Section */}
      <table style={styles.table}>
        <thead style={{ background: '#eee' }}>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Quantity</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} style={styles.tr}>
              <td style={styles.td}>{p.name}</td>
              <td style={styles.td}>{p.quantity}</td>
              <td style={styles.td}>Rs {p.price}</td>
              <td style={styles.td}>
                <button onClick={() => startEdit(p)} style={styles.btnEdit}>Edit</button>
                <button onClick={() => deleteProduct(p.id)} style={styles.btnDelete}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Simple UI Styles
const styles = {
  container: { padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: 'auto' },
  card: { background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ddd' },
  form: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', flex: '1' },
  btnMain: { padding: '10px 20px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', marginTop: '10px' },
  th: { padding: '12px', borderBottom: '2px solid #ddd', textAlign: 'left' },
  td: { padding: '12px', borderBottom: '1px solid #ddd' },
  btnEdit: { marginRight: '8px', padding: '5px 10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  btnDelete: { padding: '5px 10px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};