import { useForm } from 'react-hook-form';
import styles from './Auth.module.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

const Login = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('user');
  const [isLoading, setIsLoading] = useState(false);
  const [useDefaultHospital, setUseDefaultHospital] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  });

  const handleDefaultHospitalLogin = () => {
    setUseDefaultHospital(!useDefaultHospital);
    if (!useDefaultHospital) {
      setValue('email', 'hospital@example.com');
      setValue('password', 'hospital123');
    } else {
      setValue('email', '');
      setValue('password', '');
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const loginEndpoint = userType === 'hospital' 
        ? 'http://localhost:3001/api/users/hospital/login' 
        : 'http://localhost:3001/api/users/login';

      const response = await axios.post(loginEndpoint, {
        ...data,
        role: userType
      }, {
        withCredentials: true,
      });

      if (response.status === 200) {
        if (userType === 'hospital') {
          navigate('/hospital/dashboard');
        } else {
          navigate('/userDetails');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.message || 
                         (userType === 'hospital' 
                          ? 'Hospital login failed. Please check your credentials.' 
                          : 'Login failed. Please try again.');
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <form className={styles.authForm} onSubmit={handleSubmit(onSubmit)}>
        <h2 className={styles.authTitle}>Login to your account</h2>

        {/* User Type Selector */}
        <div className={styles.userTypeSelector}>
          <button
            type="button"
            className={`${styles.userTypeButton} ${userType === 'user' ? styles.active : ''}`}
            onClick={() => setUserType('user')}
          >
            I'm a Donor
          </button>
          <button
            type="button"
            className={`${styles.userTypeButton} ${userType === 'hospital' ? styles.active : ''}`}
            onClick={() => setUserType('hospital')}
          >
            I'm a Hospital
          </button>
        </div>

        {userType === 'hospital' && (
          <div className={styles.defaultHospitalOption}>
            <label>
              <input
                type="checkbox"
                checked={useDefaultHospital}
                onChange={handleDefaultHospitalLogin}
              />
              Use default hospital credentials
            </label>
          </div>
        )}

        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            id="email"
            type="email"
            className={styles.input}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address',
              },
            })}
            disabled={useDefaultHospital && userType === 'hospital'}
          />
          {errors.email && <div className={styles.error}>{errors.email.message}</div>}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input
            id="password"
            type="password"
            className={styles.input}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            disabled={useDefaultHospital && userType === 'hospital'}
          />
          {errors.password && <div className={styles.error}>{errors.password.message}</div>}
        </div>

        <button 
          type="submit" 
          className={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        {userType === 'user' && (
          <p className={styles.toggleText}>
            Don't have an account?{' '}
            <Link to="/register" className={styles.toggleLink}>Register</Link>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;