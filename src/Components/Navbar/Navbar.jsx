import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/MaaMasalaLogo.png'

function Navbar() {
  return (
    <div className='navbar px-3 bg-danger'>
      <div className="logo">

       <Link to="/"> <img src={logo} alt="" /></Link>
      </div>
        <Link to="/">Landing</Link>
        <Link to="/products">Products</Link>
    </div>
  )
}

export default Navbar 