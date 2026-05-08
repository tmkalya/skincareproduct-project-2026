import axios from 'axios'
import React,{useState} from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {

  // declare the states here 
  const[username,setUsername] = useState("")
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[phone,setPhone] = useState("")

  // define 3 states for posting data 
  const[loading,setLoading] =useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")
  const[strength,setStrength] = useState("")
  // function to signup user 
  const  handlesubmit = async (e) => {
   e.preventDefault()
   setLoading("Please wait....")
    // create a digital envelop to store user inputs 
    // NB: its empty and we need to append(add/attach)
    const formdata = new FormData()
    formdata.append("username",username)
    formdata.append("email",email)
    formdata.append("password",password)
    formdata.append("phone",phone)

    try {
      const response = await axios.post("http://synthiambuni.alwaysdata.net/api/signup" , formdata)
      // update setSuccess 
      setSuccess(response.data.message)
      // update setLoading 
      setLoading("")
    } catch (error) {
      setError(error.message)
      setLoading("")
    }
  }
  const checkPasswordStrength = (password) => {
    if (password.length < 4) {
      setStrength("Weak");
    } else if (password.length < 8){
      setStrength("Medium");
    } else{
      setStrength("Strong");
    }
  };


  return (
    <div  className='row  mt-1  justify-content-center  bg-info'>
      <div className='col-md-6  card  shadow '>
        <h1  className='text-danger  bg-info'>Sign Up 👤</h1>
        {/* bind the states  */}
        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className='text-danger'>{error}</h2>
        <form action=""   onSubmit={handlesubmit} >
          <input type="text" className="form-control" placeholder='Enter username  👤' onChange={(e)=>setUsername(e.target.value)}/><br />
          <input type="email" className="form-control" placeholder='Enter email 📧' onChange={(e) =>setEmail(e.target.value)}/> <br />
          <input type="password" className="form-control" placeholder=' Enter password🔒' onChange={(e) => {setPassword(e.target.value);checkPasswordStrength(e.target.value);}}/> <br />

            {password && (
              <p
              style={{
                color:
                strength==="Weak"
                ?"red"
                :strength==="Medium"
                ?"orange"
                :"green",
              }}
              >
                Password Strength: {strength}
              </p>
            )}
          <input type="tel" className="form-control" placeholder='Enter phone  📱' onChange={(e) => setPhone(e.target.value)}/> <br />
          <button  type='submit' className='btn btn-primary  w-100' >Sign Up</button> <br />
          <p>Already have an account?<Link to="/signin">Signin</Link></p>
        </form>
      </div>
    </div>
    )
}



export default Signup