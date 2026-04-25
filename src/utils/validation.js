// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Password validation - at least 8 characters, uppercase, lowercase, number, special char
export const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

// Name validation - at least 2 characters
export const validateName = (name) => {
  return name && name.trim().length >= 2
}

// Phone validation (optional)
export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone)
}

// Generic required field validation
export const validateRequired = (value) => {
  return value && value.toString().trim().length > 0
}