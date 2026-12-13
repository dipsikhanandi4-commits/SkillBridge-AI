import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../auth.jsx'

export default function Login() {
  const { login } = useAuth()
  return (
    <AuthForm title="Login" button="Login"
      fields={[['email', 'Email', 'email'], ['password', 'Password', 'password']]}
      onSubmit={(d) => login(d.email, d.password)}>
      <Link to="/forgot-password">Forgot Password?</Link>
      <span>New here? <Link to="/signup">Sign Up</Link></span>
    </AuthForm>
  )
}
