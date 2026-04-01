import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Tv } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return;
    setLoading(true);
    try {
      login(form);
      navigate('/');
    } catch (err) {
      setError(err.message === 'email_or_password_incorrect'
        ? 'Correo o contraseña incorrectos.'
        : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Animated Background */}
      <div className="auth-bg">
        <div className="auth-bg-orb orb1"></div>
        <div className="auth-bg-orb orb2"></div>
        <div className="auth-bg-orb orb3"></div>
      </div>

      <div className="auth-card glass-panel animate-fade-in">
        {/* Logo */}
        <Link to="/" className="auth-logo">
          <div className="logo-icon"><Tv size={22} color="#FFFFFF" /></div>
          <span className="logo-text">Nekorank</span>
        </Link>

        <div className="auth-header">
          <h1 className="auth-title">{t('auth', 'loginTitle')}</h1>
          <p className="auth-subtitle">{t('auth', 'loginSubtitle')}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">{t('auth', 'email')}</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder={t('auth', 'emailPlaceholder')}
                value={form.email}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <div className="label-row">
              <label className="form-label" htmlFor="login-password">{t('auth', 'password')}</label>
              <a href="#" className="forgot-link">{t('auth', 'forgotPassword')}</a>
            </div>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                placeholder={t('auth', 'passwordPlaceholder')}
                value={form.password}
                onChange={handleChange}
                className="form-input"
                required
              />
              <button
                type="button"
                className="input-icon-right"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading || !form.email || !form.password}
          >
            {loading ? <span className="btn-loader"></span> : t('auth', 'loginBtn')}
          </button>
        </form>

        <p className="auth-switch">
          {t('auth', 'noAccount')}{' '}
          <Link to="/register" className="auth-switch-link">{t('auth', 'register')}</Link>
        </p>
      </div>
    </div>
  );
}
