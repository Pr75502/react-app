import React from 'react';
import SearchInput from './features/products/SearchInput';
import ProductList from './features/products/ProductList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Search</h1>
      </header>
      <main>
        <SearchInput />
        <ProductList />
      </main>
    </div>
  );
}

export default App;