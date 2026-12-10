
import { Mail, User2Icon, Lock } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import api from '../configs/api'
import { login } from '../app/features/authSlice.js'
import { toast } from 'react-hot-toast'

const Login = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const query = new URLSearchParams(window.location.search)

    const [state, setState] = useState(
        query.get('state') === 'register' ? 'register' : 'login'
    )

    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (loading) return

        setLoading(true)

        try {
            const payload = {
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            }

            if (state === 'register') {
                payload.name = formData.name.trim()
            }

            const { data } = await api.post(
                `/api/users/${state}`,
                payload
            )

            if (!data.token) {
                if (state === 'register') {
                    toast.success(
                        data.message || 'Registration successful. Please login.'
                    )
                    setState('login')
                    setFormData(prev => ({
                        ...prev,
                        password: ''
                    }))
                    return
                }

                toast.error('Authentication token missing')
                return
            }

            localStorage.setItem('token', data.token)

            dispatch(login(data))

            toast.success(
                data.message ||
                (state === 'login'
                    ? 'Login successful'
                    : 'Registration successful')
            )

            navigate('/app')

        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                'Something went wrong'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-[380px] text-center border border-gray-300/60 rounded-2xl px-8 py-10 bg-white"
            >

                <h1 className="text-gray-900 text-3xl font-medium">
                    {state === 'login' ? 'Login' : 'Create Account'}
                </h1>

                <p className="text-gray-500 text-sm mt-2">
                    Please {state} to continue
                </p>

                {/* Login and Register buttons */}

                <div className="flex gap-2 mt-6">

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => setState('login')}
                        className={`w-1/2 py-2 rounded-lg transition ${
                            state === 'login'
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-100 text-gray-700'
                        }`}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => setState('register')}
                        className={`w-1/2 py-2 rounded-lg transition ${
                            state === 'register'
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-100 text-gray-700'
                        }`}
                    >
                        Register
                    </button>

                </div>

                {/* Full Name - Registration only */}

                {state === 'register' && (
                    <div className="flex items-center mt-6 w-full border border-gray-300 h-12 rounded-full px-5 gap-2">

                        <User2Icon className="size-4 text-gray-400" />

                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full outline-none bg-transparent"
                            required
                        />

                    </div>
                )}

                {/* Email */}

                <div className="flex items-center mt-4 w-full border border-gray-300 h-12 rounded-full px-5 gap-2">

                    <Mail className="size-4 text-gray-400" />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email id"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full outline-none bg-transparent"
                        autoComplete="email"
                        required
                    />

                </div>

                {/* Password */}

                <div className="flex items-center mt-4 w-full border border-gray-300 h-12 rounded-full px-5 gap-2">

                    <Lock className="size-4 text-gray-400" />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full outline-none bg-transparent"
                        autoComplete={
                            state === 'login'
                                ? 'current-password'
                                : 'new-password'
                        }
                        required
                    />

                </div>

                {/* Submit button */}

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-6 w-full h-11 rounded-full text-white bg-green-500 hover:bg-green-600 transition disabled:opacity-50"
                >
                    {loading
                        ? 'Please wait...'
                        : state === 'login'
                            ? 'Login'
                            : 'Create Account'}
                </button>

                {/* Switch Login / Register */}

                <p className="text-gray-500 text-sm mt-5">

                    {state === 'login'
                        ? "Don't have an account?"
                        : 'Already have an account?'}

                    {' '}

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                            setState(
                                state === 'login'
                                    ? 'register'
                                    : 'login'
                            )
                        }
                        className="text-green-500 hover:underline"
                    >
                        {state === 'login' ? 'Register' : 'Login'}
                    </button>

                </p>

            </form>

        </div>
    )
}

export default Login
