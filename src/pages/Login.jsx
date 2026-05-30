import { BookOpen, User, Lock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Login({ onLogin }) {
  const [rollNo, setRollNo] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/student-portal/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ identifier: rollNo })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      onLogin(data.student);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-logo">
            <div className="login-logo-icon">
              <BookOpen size={28} color="white" />
            </div>
            <h1 className="login-logo-text">Student Portal</h1>
          </div>
          
          <p className="login-subtitle">Sign in to access your student dashboard</p>
          
          {error && <div className="p-3 mb-4 rounded-md bg-danger-500 bg-opacity-20 text-danger-400 text-sm font-medium border border-danger-500">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Roll Number / Admission No</label>
              <div className="form-input-wrapper">
                <User size={18} className="form-input-icon" />
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. 10-A-45"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="form-input-wrapper">
                <Lock size={18} className="form-input-icon" />
                <input 
                  type="password" 
                  className="form-input" 
                  placeholder="•••••••• (Any)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  // NOTE: Currently backend doesn't check password
                />
              </div>
            </div>
            
            <div className="form-remember">
              <label className="form-checkbox-label">
                <input type="checkbox" className="form-checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="form-link">Forgot Password?</a>
            </div>
            
            <button type="submit" className="btn-login" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In'} 
              {!loading && <ArrowRight size={16} className="ml-2 inline align-middle" />}
            </button>
          </form>
          
          <div className="login-demo">
            <p>Demo Login Credentials</p>
            <code>Any Roll No & Password</code>
          </div>
        </div>
      </div>
    </div>
  );
}
