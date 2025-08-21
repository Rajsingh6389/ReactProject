import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import AuthService from "../appwrite/auth";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { login as StoreLogin } from "../store/AuthSlice";
import { Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onLogin = async (data) => {
    try {
      const session = await AuthService.login({ email: data.email, password: data.password });

      if (session) {
        const userData = await AuthService.getCurrentUser();
        if (userData) {
          dispatch(StoreLogin(userData));
          navigate("/");
        }
      } else {
        setApiError("User Not Found. Please SignUp First.");
      }
    } catch (error) {
      setApiError(error.message || "Login Failed");
    }
  };

  return (
    <StyledWrapper>
      <div className="form-container">

        <p className="title">Login</p>
        {apiError && <p className="text-red-500">{apiError}</p>}

        <form onSubmit={handleSubmit(onLogin)}>
          <div className="input-group">

            <input
              type="email"
              placeholder="Enter your Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                  message: "Only Gmail addresses are allowed"
                }
              })}
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          <div className="input-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Password must be at least 8 characters" },
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
                  message: "Must contain 1 uppercase, 1 number & 1 special char"
                }
              })}
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>

          <button type="submit" className="sign">Sign in</button>
        </form>

        <p className="signup">
          Don't have an account? <Link to="/SignUp">Sign up</Link>
        </p>
        <Link to="/">
          <button className="sign" style={{ marginTop: '0.5rem', backgroundColor: '#60a5fa' }}>
            Go to Home
          </button>
        </Link>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%);

  .form-container {
    width: 320px;
    border-radius: 0.75rem;
    background-color: #111827;
    padding: 2rem;
    color: #f3f4f6;
    animation: fadeIn 0.8s ease-in-out;

  }

  .title { text-align: center; font-size: 1.5rem; font-weight: 700; }
  .input-group { margin-top: 1rem; position: relative; }
  .input-group input {
    width: 100%;
    border-radius: 0.375rem;
    border: 1px solid #374151;
    background-color: #111827;
    padding: 0.75rem 2.5rem 0.75rem 1rem;
    color: #fff;
  }

  .eye-btn {
    position: absolute;
    top: 50%;
    right: 0.5rem;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: #fff;
  }

  .sign {
    margin-top: 1rem;
    width: 100%;
    padding: 0.75rem;
    border-radius: 0.375rem;
    font-weight: 600;
    background-color: #a78bfa;
    color: #fff;
  }
`;

export default LoginPage;
