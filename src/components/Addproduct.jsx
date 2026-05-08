import axios from 'axios'
import React, {useState} from 'react'

const Addproduct = () => {
  // declare the states here 
  const[product_name,setProductName] = useState("")
  const[product_description,setProductDescription] = useState("")
  const[product_cost,setProductCost] = useState("")
  const[product_photo,setProductPhoto] = useState("")

  // define the three states for hosting data 
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")

  // function to handle submit 
  const handlesubmit = async (e) =>{
    e.preventDefault()
    setLoading("Please wait.....")
    // create digital envelope
    const formdata = new FormData()
    formdata.append("product_name",product_name)
    formdata.append("product_description",product_description)
    formdata.append("product_cost",product_cost)
    formdata.append("product_photo",product_photo)
    try {
      const response = await axios.post("http://synthiambuni.alwaysdata.net/api/addproduct",formdata)
      // update success
      setSuccess(response.data.message)
      // update setloading 
      setLoading("")
    } catch (error) {
      setError(error.message)
      setLoading("")
    }
  }
  return (
    <div className=' row mt-3 justify-content-center bg-info'>
      <h1  className='text-danger  bg-info'>Add Product</h1>
      <div  className='col-md-6 card shadow  '>
        {/* bind the state here  */}
         <h2 className='text-warning'>{loading}</h2>
         <h2 className='text-success'>{success}</h2>
        <h2 className='text-danger'>{error}</h2>
          <form action="" onSubmit={handlesubmit}>
            <p className='text-start'>Product Name  🧴</p>
            <input type="text" className='form-control' onChange={(e) => setProductName (e.target.value)}/> <br />
            <p  className='text-start'>Description  👻</p>
            <input type="text" className='form-control' onChange={(e) => setProductDescription (e.target.value)} /> <br />
            <p className='text-start'>Cost(ksh)  🤑</p>
            <input type="num"  className='form-control' onChange={(e) => setProductCost (e.target.value)} /><br/>
            <p className='text-start'>Product Photo 📷</p>
            <input type="file"  accept='image/*'  className='form-control' onChange={(e) => setProductPhoto (e.target.files[0])}/><br />
            <button type='submit' className='btn btn-primary w-100'> Add Product</button><br />
          </form>
      </div>
    </div>
  )
}

export default Addproduct