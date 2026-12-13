import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm.jsx'
import { useAuth } from '../auth.jsx'

export default function Signup() {
  const { signup } = useAuth()
  return (
    <AuthForm title="Sign Up" button="Create Account"
      fields={[['name', 'Full Name', 'text'], ['email', 'Email', 'email'], ['password', 'Password', 'password'], ['confirm', 'Confirm Password', 'password']]}
      onSubmit={async (d) => {
        if (d.password !== d.confirm) throw new Error('Passwords do not match.')
        await signup(d.name, d.email, d.password)
      }}>
      <span>Have an account? <Link to="/login">Login</Link></span>
    </AuthForm>
  )
}
