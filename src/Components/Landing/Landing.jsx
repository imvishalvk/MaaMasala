import React from 'react'
import Hero1 from '../../assets/Hero1.png'
import Hero2 from '../../assets/Hero2.png'
import dhaniya from '../../assets/DhaniyaPowder.png'

function Landing() {
  return (
    <>
      <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={Hero1} className="d-block w-100" alt="" />
          </div>
          <div className="carousel-item">
            <img src={Hero2} className="d-block w-100" alt="" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Products */}
      <div className="container">
        <h2>All Products</h2>
        <hr />
        <div className="container">
          <div className="card" style={{ width: "300px" }}>
            <img src={dhaniya} alt="" />
            <h4 className='px-2'>Dhaniya Powder</h4>
            <hr className='mx-4 my-2' />
            <div className="d-flex justify-content-between align-items-center px-2 mb-2">
              <div className="fs-"><strong>₹49.00/-</strong> <span className='text-decoration-line-through' style={{fontSize:"13px"}}>₹59.00</span></div>
              <div className="btn btn-success">Add to Cart +</div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Landing