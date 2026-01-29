
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Navbar from './Components/Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import AllProduct from './Components/All Product/AllProduct';
import Cart from './Components/Cart/Cart';
import ProductPage from './Components/Product Page/ProductPage';
import Landing from './Components/Landing/Landing';

function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Landing/>}/>
      <Route path='/products' element={<AllProduct/>}/>
      <Route path='cart' element={<Cart/>}/>
      <Route path='/product' element={<ProductPage/>}/>
    </Routes>
    </>
  )
}

export default App