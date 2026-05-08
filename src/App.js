// import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesapayment from './components/Mpesapayment';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
function App() {
  return (
    <BrowserRouter>

      <div className="App">
        {/* navbar goes here  */}
        <Navbar />
        <header className="App-header">
          <h1 className='text-danger'>Welcome to skin care products</h1>
        </header>

        <nav className='text-start bg-info '>
          <Link to="/" className='btn btn-info m-1'>Getproducts</Link>
          <Link to="/signup" className='btn btn-info m-2'>Signup</Link>
          <Link to="/signin" className='btn btn-info m-1'>Signin</Link>
          <Link to="/addproduct" className='btn btn-info m-2'>Addproduct</Link>
        </nav>

        <Routes >
          <Route path="/" element={<Getproduct />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/addproduct" element={<Addproduct />} />
          <Route path="/makepayment" element={<Mpesapayment />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        {/* footer goes here  */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
