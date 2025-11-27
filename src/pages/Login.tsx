import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SignIn from '../assets/signin.svg'
import { Link, useNavigate } from 'react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { AuthApi } from '../features/api/AuthApi'
import { useDispatch } from 'react-redux'
import { setCredentials } from '../features/slice/AuthSlice'
import { toast, Toaster } from 'sonner'

type LoginFormValues = {
    email: string;
    password: string;
};

const Login:React.FC = () => {

     const [loginUser, { isLoading }] = AuthApi.useLoginUserMutation();

    

    const { register, handleSubmit, formState: { errors }, reset} = useForm<LoginFormValues>();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    
    const handleLoginForm: SubmitHandler<LoginFormValues> = async(data) => {
        try {
            console.log(data)
            const response = await loginUser(data).unwrap();
            //see the response
            console.log('Login successful:', response);

            //displatch login success to local storage
            dispatch(setCredentials({ token: response.token, user: response.userInfo }));
            //navigate to home page
           
            if (response.userInfo.user_type==='customer'){
                navigate('/meals')
            } else if (response.userInfo.user_type==='admin'){
                navigate('/admin-dashboard')
            } else{
                navigate('/')
            }
            //toast.success(data.success);
            
        } catch (error:any) {
            console.error('Login failed:', error);
            //display error
            toast.error(error.data.error);
        }
    };

  return (
    <>
    <style>
        {`
          @media (max-width: 640px) {
            .image-wrapper {
              display: none;
            }
          }
        `}
      </style>
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
            <Toaster position="top-center" richColors/>
            <Navbar />
            <div style={{
                minHeight: '80vh',
                background: '#f8f9fa',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2.5rem 1rem'
            }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '2.5rem',
                    backgroundColor: 'white',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    width: '100%',
                    maxWidth: '1200px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                }}>
                    {/* Image Section */}
                    <div className="image-wrapper" 
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #eed278ff 0%, #ee7525ff 50%, #995a30ff 100%)',
                        padding: '1rem',
                    }}>
                        <img
                            src={SignIn}
                            alt="Login"
                            style={{
                                width: '100%',
                                maxWidth: '400px',
                                borderRadius: '16px',
                                height: 'auto'
                            }}
                        />
                    </div>
                    {/* Form Section */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem'
                    }}>
                        <div style={{
                            width: '100%',
                            maxWidth: '400px',
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: '2rem'
                        }}>
                            <div style={{ textAlign: 'center', marginBottom: '1.0rem' }}>
                                <h2 style={{
                                    fontSize: '2.0rem',
                                    fontWeight: 'bold',
                                    color: '#FF8400',
                                    marginBottom: '0.5rem',
                                    margin: 0
                                }}>
                                    Welcome Back
                                </h2>
                                <p style={{
                                    color: '#eca381ff',
                                    fontSize: '1rem',
                                    margin: 0
                                }}>
                                    Sign in to your Mama Joy's account
                                </p>
                            </div>

                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }} 
                              onSubmit={handleSubmit(handleLoginForm)}>
                                {/* Email Field */}
                                <div>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '0.875rem',
                                        fontWeight: '500',
                                        color: '#374151',
                                        marginBottom: '0.375rem'
                                    }} htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                     {...register('email', { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })}
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '8px',
                                            fontSize: '0.875rem',
                                            backgroundColor: 'transparent',
                                            transition: 'all 0.3s ease',
                                            outline: 'none',
                                            boxSizing: 'border-box'
                                        }}
                                    />
                                </div>
                                 {errors.email && (
                                    <p>
                                        {errors.email.message}
                                    </p>
                                )}

                                {/* Password Field */}
                                <div>
                                    <label style={{
                                        display: 'block',
                                        fontSize: '0.875rem',
                                        fontWeight: '500',
                                        color: '#374151',
                                        marginBottom: '0.375rem'
                                    }} htmlFor="password">
                                        Password
                                    </label>
                                    <input
                                    {...register('password', { required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })}
                                        type="password"
                                        id="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            border: '1px solid #d1d5db',
                                            borderRadius: '8px',
                                            fontSize: '0.875rem',
                                            backgroundColor: 'transparent',
                                            transition: 'all 0.3s ease',
                                            outline: 'none',
                                            boxSizing: 'border-box'
                                        }}
                                    />
                                </div>

                                {/* Forgot Password Link */}
                                <div style={{ textAlign: 'right' }}>
                                    <Link to="#" style={{
                                        color: '#d97706',
                                        textDecoration: 'none',
                                        fontSize: '0.875rem'
                                    }}>
                                        Forgot your password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    disabled = {isLoading}
                                    style={{
                                        backgroundColor: '#FF8400',
                                        color: 'white',
                                        padding: '1rem',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontSize: '1rem',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        marginTop: '0.5rem',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                        width: '100%'
                                    }}
                                >
                                     {isLoading ? <span className="loading loading-spinner text-warning"></span> : 'Sign In'}
                                </button>

                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.5rem',
                                    textAlign: 'center',
                                    marginTop: '1rem'
                                }}>
                                    <Link to="/" style={{
                                        color: '#FF8400',
                                        textDecoration: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.875rem'
                                    }}>
                                        <span role="img" aria-label="home">🏡</span> Go to HomePage
                                    </Link>
                                    <Link to="/register" style={{
                                        color: '#d97706',
                                        textDecoration: 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.875rem'
                                    }}>
                                        Don't have an account? Register
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                    
                </div>
            </div>
            <Footer />
        </div>
        </>
    )
}

export default Login
