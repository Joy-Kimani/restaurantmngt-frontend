import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link, useNavigate } from 'react-router'
import signup from '../assets/signup.svg'
import './register.css'
import { Toaster, toast } from 'sonner';
import { AuthApi } from '../features/api/AuthApi'
import { useForm, type SubmitHandler } from "react-hook-form"


type RegisterFormValues = {
    first_name: string
    last_name: string
    email: string
    phone_number: string
    password: string
}


const Register:React.FC = () => {

  // Query mutation hook for registration 
  const [registerUser, { isLoading}] = AuthApi.useRegisterUserMutation();

  

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>();
  //navigate the user after successful login
  const navigate = useNavigate();

  const handleSubmitForm: SubmitHandler<RegisterFormValues> = async(data) =>{
    try {
      console.log(data)
      const response = await registerUser(data).unwrap();
      console.log('Registration successful:', response)
      
      //navigate to login afyer registering
      navigate('/login');
    } catch (error:any) {
      console.error('Registration failed:', error);
            toast.error(error.data.error);     
    }
  }


  return (
    <div className="signup-page">
      <Toaster position="top-center" richColors/>
      <Navbar />
      <div className="signup-container">
        <div className="signup-card">
          {/* Form Section */}
          <div className="signup-form-wrapper">
            <div className="signup-form">
              <div className="signup-header">
                <h2>Join Mama Joy's Place</h2>
                <p>Create your account</p>
              </div>

              <form onSubmit={handleSubmit(handleSubmitForm)}>
                {/* First Row */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="first_name">First Name</label>
                    <input 
                      {...register('first_name', { required: "Must be atleast one character", minLength:2 })}
                      type ="text"
                      id="first_name" 
                      placeholder="First Name" />
                      {errors.first_name && <p style={{color:"red"}}>First Name is required</p>}
                     
                  </div>
                  <div className="form-group">
                    <label htmlFor="last_name">Last Name</label>
                    <input
                    {...register('last_name', { required: "Must be atleast one character", minLength:2 })} 
                    type="text" 
                    id="last_name" 
                    placeholder="Last Name" />
                    {errors.last_name && <p style={{color:"red"}}>Last Name is required</p>}
                  </div>
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input  {...register('email', { required: true})}
                  type="email" id="email" placeholder="Email address" />
                  {errors.email && <p style={{color:"red"}}>Email required</p>}
                </div>

                {/* Phone */}
                <div className="form-group">
                  <label htmlFor="phone_number">Phone Number</label>
                  <input {...register('phone_number', {required: true})}
                  type="tel" id="phone_number" placeholder="Phone Number" />
                </div>

                {/* Password */}
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input {...register('password', {required:true})}
                  type="password" id="password" placeholder="Password" />
                  {errors.password && <p>PassWord is required!</p>}
                </div>
                
                
                <button type="submit" disabled={isLoading} className="signup-btn">
                  {isLoading ? <span className="loading loading-spinner text-warning"></span> : 'Create Account'}
                </button>
                

                <div className="signup-links">
                  <Link to="/">🏡 Go to HomePage</Link>
                  <Link to="/login" className="login-link">
                    Already have an account? Login
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Image Section */}
          <div className="signup-image">
            <img src={signup} alt="Register" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register
