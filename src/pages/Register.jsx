import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Tv } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t } = useLanguage();

  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError(t('auth', 'passwordMismatch'));
      return;
    }
    setLoading(true);
    try {
      register(form);
      navigate('/');
    } catch (err) {
      setError(err.message === 'email_already_exists'
        ? 'Este correo ya está registrado.'
        : err.message);
    } finally {
      setLoading(false);
    }
  };

  const isValid = form.username && form.email && form.password && form.confirmPassword;

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="auth-bg-orb orb1"></div>
        <div className="auth-bg-orb orb2"></div>
        <div className="auth-bg-orb orb3"></div>
      </div>

      <div className="auth-card glass-panel animate-fade-in">
        <Link to="/" className="auth-logo">
          <div className="logo-icon"><Tv size={22} color="#FFFFFF" /></div>
          <span className="logo-text">Nekorank</span>
        </Link>

        <div className="auth-header">
          <h1 className="auth-title">{t('auth', 'registerTitle')}</h1>
          <p className="auth-subtitle">{t('auth', 'registerSubtitle')}</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-username">{t('auth', 'username')}</label>
            <div className="input-wrapper">
              <User size={18} className="input-icon" />
              <input
                id="reg-username"
                type="text"
                name="username"
                autoComplete="username"
                placeholder={t('auth', 'usernamePlaceholder')}
                value={form.username}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-email">{t('auth', 'email')}</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input
                id="reg-email"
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
            <label className="form-label" htmlFor="reg-password">{t('auth', 'password')}</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="new-password"
                placeholder={t('auth', 'passwordPlaceholder')}
                value={form.password}
                onChange={handleChange}
                className="form-input"
                required
              />
              <button type="button" className="input-icon-right" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="reg-confirm">{t('auth', 'confirmPassword')}</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                autoComplete="new-password"
                placeholder={t('auth', 'confirmPasswordPlaceholder')}
                value={form.confirmPassword}
                onChange={handleChange}
                className={`form-input ${form.confirmPassword && form.password !== form.confirmPassword ? 'input-error' : ''}`}
                required
              />
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="auth-submit-btn" disabled={loading || !isValid}>
            {loading ? <span className="btn-loader"></span> : t('auth', 'registerBtn')}
          </button>
        </form>

        <p className="auth-switch">
          {t('auth', 'haveAccount')}{' '}
          <Link to="/login" className="auth-switch-link">{t('auth', 'login')}</Link>
        </p>
      </div>
    </div>
  );
}
