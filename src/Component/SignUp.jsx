import React from "react";
import styled from "styled-components";
import { useNavigate, Link, data } from 'react-router-dom';
import AuthService from '../appwrite/auth';
import { useForm } from "react-hook-form"
import { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";


const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();
  // const [signUpMessage, setSignUpMessage] = useState("");
  const [message, setMessage] = useState("Please SignUp");

  const onSignUp = async (data) => {
    setLoading(true);
    try {
      const userAccount = await AuthService.SignUp({
        email: data.email,
        password: data.password,
        name: data.name
      });

      if (userAccount) {
        setMessage("✅ Sign Up Success. Please go to Login Page.");

      }
    } catch (error) {
      setMessage("❌ User Already Exits. Go To Login Page.");
    } finally {
      setLoading(false);
    }
  };




  return (
    <StyledWrapper>
      <div className="form-box">
        <form className="form  bg-zinc-800" onSubmit={handleSubmit(onSignUp)}>
          <span className="title">Sign up</span>
          <p className="text-green-500">{message}</p>
          <span className="subtitle">Create a free account with your email.</span>
          <div className="form-container">
            <input type="text" className="input" placeholder="Full Name"
              {...register("name", { required: true })}

            />
            <input type="email" className="input" placeholder="Email"
              {...register("email", {
                required: true, pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                  message: "Only Gmail addresses are allowed"
                }
              })}
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
            <input type={showPassword ? "text" : "password"} className="input" placeholder="Password"
              {...register("password", {
                required: true, minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters"
                },

                pattern: {
                  value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
                  message: "Password must contain 1 uppercase, 1 number & 1 special char"
                }
              })}
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={13} />}
            </button>
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}

          </div>


          <button disabled={loading}>
            {loading ? "Signing up..." : "Sign Up"}
          </button>

        </form>
        <div className="form-section">
          <p>
            Have an account? : <Link to="/login" className="login-link">Login</Link>
          </p>
          <Link to="/">
            <button className="rounded-xl text-center w-40 text-black" style={{ marginTop: '0.5rem', backgroundColor: '#60a5fa' }}>
              Go to Home
            </button>
          </Link>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%);
  padding: 20px;

  .form-box {
    max-width: 360px;
    width: 100%;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(12px);
    border-radius: 20px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    color: #010101;
    animation: fadeIn 0.8s ease-in-out;
  }

  .form {
    display: flex;
    flex-direction: column;
    padding: 32px 28px 28px;
    gap: 18px;
    text-align: center;
  }

  /* Text */
  .title {
    font-weight: 700;
    font-size: 1.8rem;
    color: #fff;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
  }

  .subtitle {
    font-size: 1rem;
    color: #e0e0e0;
  }

  /* Inputs */
  .form-container {
    border-radius: 12px;
    background-color: rgba(255, 255, 255, 0.25);
    margin: 1rem 0 0.5rem;
    width: 100%;
    overflow: hidden;
  }

  .input {
    background: transparent;
    border: 0;
    outline: 0;
    height: 45px;
    width: 100%;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    font-size: 0.95rem;
    padding: 10px 15px;
    color: #fff;
    transition: all 0.3s ease;
  }

  .input::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }

  .input:focus {
    background: rgba(255, 255, 255, 0.1);
    border-bottom: 1px solid #fff;
  }

  /* Button */
  .form button {
    background: linear-gradient(135deg, #0066ff, #00d4ff);
    color: #fff;
    border: 0;
    border-radius: 30px;
    padding: 12px 18px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s ease, background 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 102, 255, 0.4);
  }

  .form button:hover {
    transform: scale(1.05);
    background: linear-gradient(135deg, #005ce6, #00b7ff);
  }

  .form button:active {
    transform: scale(0.97);
  }

  /* Bottom Section */
  .form-section {
    padding: 16px;
    font-size: 0.9rem;
    background-color: rgba(200, 200, 200, 1);   /* Tailwind "gray-900" */
    text-align: center;
    text-decoration: none; /* optional */
    
}
  .login-link {
  color: red;
  text-decoration: none; /* optional */
}


  }

  .form-section a {
    font-weight: bold;
    color: #fff;
    transition: color 0.3s ease;
  }

  .form-section a:hover {
    color: #00e0ff;
    text-decoration: underline;
  }

  /* Animations */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive */
  @media (max-width: 480px) {
    .form-box {
      max-width: 100%;
    }
  }
`;

export default SignUp;
