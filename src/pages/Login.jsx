import { useEffect, useState } from 'react'
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ClassExplorer from '../components/ClassExplorer.jsx'
import { auth, isFirebaseConfigured } from '../firebase.js'

const getAuthErrorMessage = (error) => {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'The email or password is incorrect.'
    case 'auth/email-already-in-use':
      return 'An account already exists for this email. Sign in instead.'
    case 'auth/weak-password':
      return 'Choose a password with at least 6 characters.'
    case 'auth/invalid-email':
      return 'Enter a valid email address.'
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is not enabled in Firebase Console.'
    case 'auth/too-many-requests':
      return 'Too many sign-in attempts. Please wait and try again.'
    case 'auth/popup-closed-by-user':
      return 'The Google sign-in window was closed before sign-in completed.'
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in window. Allow popups and try again.'
    case 'auth/unauthorized-domain':
      return 'This site is not authorized for Firebase sign-in. Add its domain in Firebase Console.'
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.'
    default:
      return 'Sign-in failed. Please try again.'
  }
}

const Login = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const isCreatingAccount = location.pathname === '/signup'
  const [user, setUser] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!auth) return undefined

    return onAuthStateChanged(
      auth,
      (currentUser) => setUser(currentUser),
      () => setErrorMessage('Could not verify your sign-in status. Please refresh.'),
    )
  }, [])

  const runAuthAction = async (action, redirectToHome = false) => {
    setErrorMessage('')

    if (!auth) {
      setErrorMessage('Firebase is not configured. Set up the project environment variables to sign in.')
      return
    }

    setIsLoading(true)
    try {
      await action(auth)
      if (redirectToHome) navigate('/classes#classes', { replace: true })
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error))
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailSubmit = (event) => {
    event.preventDefault()

    if (isCreatingAccount && password !== confirmPassword) {
      setErrorMessage('Passwords do not match.')
      return
    }

    void runAuthAction(
      (currentAuth) => {
        if (isCreatingAccount) {
          return createUserWithEmailAndPassword(
            currentAuth,
            email.trim(),
            password,
          )
        }

        return signInWithEmailAndPassword(currentAuth, email.trim(), password)
      },
      true,
    )
  }

  const handleGoogleSignIn = () => {
    void runAuthAction(
      (currentAuth) => {
        const provider = new GoogleAuthProvider()
        provider.setCustomParameters({ prompt: 'select_account' })
        return signInWithPopup(currentAuth, provider)
      },
      true,
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 text-left sm:px-8">
      <section className="mx-auto w-full max-w-xl rounded-3xl bg-[#fffdf8] p-8 shadow-[0_12px_30px_rgb(35_51_43_/_8%)] sm:p-10">
        <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#398454]">
          KIDS SCHOOL PORTAL
        </p>
        <h1 className="!m-0 !text-3xl !font-extrabold !tracking-tight !text-[#23332b] sm:!text-4xl">
          {user
            ? 'You’re signed in'
            : isCreatingAccount
              ? 'Create your account'
              : 'Welcome back'}
        </h1>

        {user ? (
          <div className="mt-6">
            <p className="text-base text-[#59665d]">
              Signed in as {user.email || user.displayName || 'your account'}.
            </p>
            <button
              className="mt-6 rounded-full bg-[#398454] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2f7047] disabled:cursor-wait disabled:opacity-60"
              type="button"
              disabled={isLoading}
              onClick={() => void runAuthAction(signOut)}
            >
              {isLoading ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-base text-[#59665d]">
              {isCreatingAccount
                ? 'Create an account with your email or Google account.'
                : 'Sign in with your school email or Google account.'}
            </p>

            {!isFirebaseConfigured && (
              <p
                className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
                role="status"
              >
                Firebase is not configured. Copy <code>.env.example</code> to{' '}
                <code>.env.local</code>, add your Firebase web app settings, then
                enable Email/Password and Google providers in Firebase Console.
              </p>
            )}

            {errorMessage && (
              <p
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                role="alert"
              >
                {errorMessage}
              </p>
            )}

            <form className="mt-6 space-y-4" onSubmit={handleEmailSubmit}>
              <label className="block text-sm font-semibold text-[#23332b]">
                Email
                <input
                  className="mt-2 w-full rounded-xl border border-[#d9e0d9] bg-white px-4 py-3 text-base text-[#23332b] outline-none transition focus:border-[#398454] focus:ring-2 focus:ring-[#398454]/20"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <label className="block text-sm font-semibold text-[#23332b]">
                Password
                <input
                  className="mt-2 w-full rounded-xl border border-[#d9e0d9] bg-white px-4 py-3 text-base text-[#23332b] outline-none transition focus:border-[#398454] focus:ring-2 focus:ring-[#398454]/20"
                  type="password"
                  name="password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  minLength={isCreatingAccount ? 6 : undefined}
                  autoComplete={
                    isCreatingAccount ? 'new-password' : 'current-password'
                  }
                />
              </label>
              {isCreatingAccount && (
                <label className="block text-sm font-semibold text-[#23332b]">
                  Confirm password
                  <input
                    className="mt-2 w-full rounded-xl border border-[#d9e0d9] bg-white px-4 py-3 text-base text-[#23332b] outline-none transition focus:border-[#398454] focus:ring-2 focus:ring-[#398454]/20"
                    type="password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                  />
                </label>
              )}
              <button
                className="w-full rounded-full bg-[#398454] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2f7047] disabled:cursor-wait disabled:opacity-60"
                type="submit"
                disabled={isLoading || !isFirebaseConfigured}
              >
                {isLoading
                  ? isCreatingAccount
                    ? 'Creating account…'
                    : 'Signing in…'
                  : isCreatingAccount
                    ? 'Create account with email'
                    : 'Sign in with email'}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-[#59665d]">
              {isCreatingAccount
                ? 'Already have an account?'
                : 'New to Kids School?'}{' '}
              <button
                className="border-0 bg-transparent p-0 font-semibold text-[#398454] hover:underline"
                type="button"
                onClick={() => {
                  const nextMode = !isCreatingAccount
                  setErrorMessage('')
                  navigate(nextMode ? '/signup' : '/login')
                }}
              >
                {isCreatingAccount ? 'Sign in' : 'Create an account'}
              </button>
            </p>

            <div className="my-5 flex items-center gap-3 text-xs font-medium text-[#7e8d82]">
              <span className="h-px flex-1 bg-[#e5e9e5]" />
              OR
              <span className="h-px flex-1 bg-[#e5e9e5]" />
            </div>

            <button
              className="flex w-full items-center justify-center gap-3 rounded-full border border-[#d9e0d9] bg-white px-5 py-3 text-sm font-semibold text-[#23332b] transition-colors hover:bg-[#f5f8f3] disabled:cursor-wait disabled:opacity-60"
              type="button"
              disabled={isLoading || !isFirebaseConfigured}
              onClick={handleGoogleSignIn}
            >
              <span className="font-bold text-[#4285f4]" aria-hidden="true">
                G
              </span>
              {isLoading ? 'Signing in…' : 'Continue with Google'}
            </button>
          </>
        )}

        {errorMessage && user && (
          <p
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            role="alert"
          >
            {errorMessage}
          </p>
        )}

        <Link
          className="mt-7 inline-flex text-sm font-semibold text-[#398454] no-underline hover:underline"
          to="/"
        >
          Back to classes
        </Link>
      </section>

      <ClassExplorer />
    </main>
  )
}

export default Login
