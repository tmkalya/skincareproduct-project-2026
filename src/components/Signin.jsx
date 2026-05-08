import axios from 'axios'
import { useState } from 'react'
import React  from 'react'
import { Link } from 'react-router-dom'

const Signin = () => {
// define the  states here
const[email,setEmail] = useState("")
const[password,setPassword] = useState("")
// define the three states for posting data 
const[loading,setLoading] = useState("")
const[success,setSuccess] = useState("")
const[error,setError] = useState("")
// function to signin user 
const  handlesubmit = async (e) =>{
      e.preventDefault()
      setLoading("Please wait.....")
      // create a digital envelope to store user inputs 
      const formdata = new FormData()
      formdata.append("email", email)
      formdata.append("password", password)
      try {
        const response = await axios.post("http://synthiambuni.alwaysdata.net/api/signin" ,formdata)
        setSuccess(response.data.message)
        setLoading("")
      } catch (error) {
        setError(error.message)
        setLoading("")
      }
}
  return (
    <div className='row  mt-2   justify-content-center  bg-info'>
      <div  className='col-md-6  card  shadow '>
    <h1   className='text-danger  bg-info'>Signin 🔓</h1>
    <h2 className='text-warning'>{loading}</h2>
    <h2 className='text-success'>{success}</h2>
    <h2 className='text-danger'>{error}</h2>
    <form action=""  onSubmit={handlesubmit}>
    <input type="email"  className='form-control' placeholder='Enter Email ✉️' onChange={(e) => setEmail(e.target.value)}/><br />
    <input type="password" className='form-control' placeholder='Enter Password  🔑' onChange={(e) => setPassword(e.target.value)} /><br />
    <button type='submit' className='btn btn-primary w-100' >Signin</button>
    <p>Dont have account? <Link to = "/signup">Signup</Link></p>
    </form>
      </div>
    </div>
    

    


  )
}

export default Signin