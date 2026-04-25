import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'https://ecomm-backend-latest-syi6.onrender.com'

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add error handling interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || 'An error occurred. Please try again.'
    return Promise.reject(new Error(message))
  }
)

// Login function
export const loginUser = async ({ email, password, rememberMe }) => {
  try {
    const response = await axiosInstance.post('/login', {
      email,
      password,
      rememberMe,
    })

    const { token, user } = response.data

    if (token) {
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('authToken', 'Bearer ' + token)
      storage.setItem('user', JSON.stringify(user))
    }

    return response.data
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

// Signup function
export const signupUser = async ({ firstName, lastName, email, password }) => {
  try {
    const response = await axiosInstance.post('/register', {
      firstName,
      lastName,
      email,
      password,
    })

    return response.data
  } catch (error) {
    console.error('Signup error:', error)
    throw error
  }
}

// Logout function
export const logoutUser = () => {
  try {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    sessionStorage.removeItem('authToken')
    sessionStorage.removeItem('user')

    return { success: true }
  } catch (error) {
    console.error('Logout error:', error)
    throw new Error('Logout failed. Please try again.')
  }
}

// Get stored user data
export const getCurrentUser = () => {
  try {
    const userFromLocal = localStorage.getItem('user')
    const userFromSession = sessionStorage.getItem('user')

    const userData = userFromLocal || userFromSession
    return userData ? JSON.parse(userData) : null
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

// Get stored auth token
export const getAuthToken = () => {
  return localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
}

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = getAuthToken()
  const user = getCurrentUser()
  return !!(token && user)
}

// Forgot password function
export const forgotPassword = async (email) => {
  try {
    const response = await axiosInstance.post('/auth/forgot-password', { email })
    return response.data
  } catch (error) {
    console.error('Forgot password error:', error)
    throw error
  }
}

// Reset password function
export const resetPassword = async ({ token, password }) => {
  try {
    const response = await axiosInstance.post('/auth/reset-password', {
      token,
      password,
    })
    return response.data
  } catch (error) {
    console.error('Reset password error:', error)
    throw error
  }
}

// Verify email function
export const verifyEmail = async (token) => {
  try {
    const response = await axiosInstance.post('/auth/verify-email', { token })
    return response.data
  } catch (error) {
    console.error('Email verification error:', error)
    throw error
  }
}

// Refresh token function
export const refreshToken = async () => {
  try {
    const currentToken = getAuthToken()
    if (!currentToken) {
      throw new Error('No token available')
    }

    const response = await axiosInstance.post('/auth/refresh', {}, {
      headers: {
        Authorization: currentToken,
      },
    })

    const { token } = response.data

    if (token) {
      const storage = localStorage.getItem('authToken') ? localStorage : sessionStorage
      storage.setItem('authToken', 'Bearer ' + token)
    }

    return response.data
  } catch (error) {
    console.error('Token refresh error:', error)
    logoutUser()
    throw new Error('Session expired. Please login again.')
  }
}