import axios from 'axios'
import React, { useState } from 'react'
import{useLocation}  from "react-router-dom"
import { useCart } from '../contexts/CartContext'

const Mpesapayment = () => {

  const { singleproduct } = useLocation().state || {}
  const { cart, cartTotal, clearCart } = useCart() || { cart: [], cartTotal: 0, clearCart: () => {} }
  const  imagepath="http://synthiambuni.alwaysdata.net/static/images/"

  // declare states here 
  const [phone,setPhone] = useState("")

  // three states for posting data 
  const[loading,setLoading] =useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  const amountToPay = singleproduct ? Number(singleproduct.product_cost || 0) : Number(cartTotal || 0)

  // function to submit payment 
  const  handlesubmit = async(e) =>{
    e.preventDefault()
    if (!phone) {
      setError('Please enter phone number')
      return
    }
    if (amountToPay <= 0) {
      setError('Nothing to pay')
      return
    }

    setLoading("Please wait.....")
    // create digital envelope 
    const  formdata = new FormData()
    formdata.append("phone",phone)
    formdata.append("amount", amountToPay)
    // if paying for cart, send items as JSON
    if (!singleproduct) {
      formdata.append('items', JSON.stringify(cart))
    } else {
      formdata.append('item', JSON.stringify(singleproduct))
    }

    try {
      const response = await axios.post ("http://higgs.alwaysdata.net/api/mpesa_payment" ,formdata)
      // update success 
      setSuccess(response.data.message || 'Payment request sent')
      // clear cart if payment initiated for cart
      if (!singleproduct) clearCart()
      // update setloading 
      setLoading("")
    } catch (error) {
      setError(error?.response?.data?.message || error.message || 'Payment failed')
      setLoading("")
    }
  }

  return (
    <div className='row  justify-content-center'>
        <h1 className='text-danger'>Make payment  -  Lipa Na Mpesa</h1>
        <div className="card shadow col-md-8 p-4">
            {/* image  goes here  */}
            {singleproduct && (
              <>
                <img src={ imagepath + singleproduct.product_photo} alt="" style={{height:"300px", objectFit:"contain"}}/>
                <h5 className='text-warning text-start'>{singleproduct.product_name}</h5>
                <p  className='text-start'>{singleproduct.product_description}</p>
                <b  className='text-warning  text-start'>Ksh{singleproduct.product_cost}</b><br />
              </>
            )}

            {!singleproduct && (
              <>
                <h5 className='text-start'>Paying for cart items ({cart.length})</h5>
                <ul>
                  {cart.map(i => (
                    <li key={i.id}>{i.name} x{i.quantity} - Ksh{((i.price || 0) * (i.quantity || 0)).toFixed(2)}</li>
                  ))}
                </ul>
                <b className='text-warning'>Total: Ksh{cartTotal.toFixed(2)}</b>
              </>
            )}

            {/* bind states  */}
          <h2 className='text-warning'>{loading}</h2>
          <h2 className='text-success'>{success}</h2>
          <h2 className='text-danger'>{error}</h2>
            <form action=""  onSubmit={handlesubmit}>
              <input type="number" className="form-control" placeholder='Enter phone 254xxxxxxxxx' onChange={(e) => setPhone (e.target.value)} /><br />
              <button type='submit' className='btn btn-info w-100'>Make payment ({amountToPay.toFixed(2)})</button>
            </form>
        </div>
    </div>
  )
}

export default Mpesapayment