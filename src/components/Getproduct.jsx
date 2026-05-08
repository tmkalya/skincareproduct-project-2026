import axios from "axios"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import React from 'react'
import Carousel from "./Carousel"
import { useCart } from '../contexts/CartContext';

// import { Button } from "bootstrap"
const Getproduct = () => {
  const navigate = useNavigate()
  // declare the states here 
  const [loading, setLoading] = useState("")
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(8)

  const filtered_products = products.filter((item) =>
    item.product_name.toLowerCase().includes(search.toLowerCase()) ||

    item.product_description.toLowerCase().includes(search.toLowerCase())
  );

  // function to get products 
  const getproducts = async () => {
    setLoading("Please wait....")
    try {
      const response = await axios.get("http://synthiambuni.alwaysdata.net/api/getproducts")
      setProducts(response.data)
      setLoading("")
    } catch (error) {
      setError("Something went wrong......")
      setLoading("")
    }
  }
  // call the function 
  useEffect(() => {
    getproducts()
  }, [])
  console.log(products);
  const imagepath = "http://synthiambuni.alwaysdata.net/static/images/"
  return (
    <div className="row bg-info">
      {/* carousel goes here  */}
      <Carousel />
      {/* navbar goes here  */}

      <div className="row justify-content-center mt-3 mb-3 ">
        <input

          className="form-control w-50"
          type="Search"
          placeholder="Search Products....."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h1 className="text-danger bg-info" >Available products</h1>
      {/* bind the states  */}
      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-danger">{error}</h2>
      {/* map the products  */}
      {filtered_products.slice(0, visibleCount).map((singleproduct) => (
        <div className="col-md-3 mb-4" key={singleproduct.id || singleproduct.product_id || singleproduct.product_name}>
          <div className="card shadow h-100">
            <img src={imagepath + singleproduct.product_photo} alt="" style={{ height: "200px" }} />
            <div className="card-body">
              <h1 className="text-info">{singleproduct.product_name}</h1>
              <p>{singleproduct.product_description}</p>
              <b className="text-warning">ksh{singleproduct.product_cost}</b><br />
                <button className="btn btn-danger" onClick={() => navigate("/makepayment", { state: { singleproduct } })}>Purchase now</button> <br/><br/>
              {/* Add to cart button */}
              <AddToCartButton product={singleproduct} />
            </div>
          </div>
        </div>
      ))}

      {/* load more button  */}
      <div className="text-center mt-3">
        {visibleCount < filtered_products.length && (
          <button
            className="btn btn-primary"
            onClick={() => setVisibleCount(visibleCount + 8)}
          >
            Load More
          </button>
        )}
      </div>
    </div>
  )
}

export default Getproduct

// Small component to handle adding a product to the cart
function AddToCartButton({ product }) {
  const { addItem } = useCart() || { addItem: () => { } };

  const handleAdd = () => {
    const item = {
      id: product.id || product.product_id || product.product_name,
      name: product.product_name,
      price: Number(product.product_cost) || 0,
    };
    addItem(item, 1);
  }

  return (
    <button className="btn btn-sm btn-success ms-2" onClick={handleAdd}>
      Add to cart
    </button>
  );
}