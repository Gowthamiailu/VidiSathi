import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import justiceImg from '../assets/data/justice.png'

export default function Home() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const handleStartComplaint = () => {
    if (isAuthenticated) {
      navigate('/chat')
    } else {
      // Redirect to login with return path
      navigate('/login?redirect=/chat')
    }
  }

  return (
    <div>
      <div className="hero">
        <div className="hero-inner">
          <div>
            <span className="hero-kicker">Trusted guidance</span>
            <h1 className="hero-title">VidhiSathi (AI-Powered Legal Aid)</h1>
            <p className="hero-sub">Empowering women with instant legal guidance.</p>
            <div className="hero-actions">
              <button 
                onClick={handleStartComplaint}
                className="btn btn-lg"
              >
                Start Complaint
              </button>
              <a href="/laws" className="btn-light btn-lg">View Laws</a>
            </div>
            {!isAuthenticated && (
              <p className="text-sm text-gray-600 mt-4 text-center">
                Please login to file a complaint
              </p>
            )}
          </div>
          <div className="hero-illustration">
            <img className="hero-img" src={justiceImg} alt="Justice Illustration" />
          </div>
        </div>
      </div>
    </div>
  )
} 