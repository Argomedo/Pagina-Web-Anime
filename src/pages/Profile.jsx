import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, Mail, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Profile.css';

function Alert({ type, message }) {
  if (!message) return null;
  return (
    <div className={`profile-alert ${type}`}>
      {type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
      <span>{message}</span>
    </div>
  );
}

export default function Profile() {
  const { user, updateProfile, updatePassword, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Redirect if not logged in
  if (!user) {
    navigate('/login');
    return null;
  }

  const [info, setInfo] = useState({ username: user.username, email: user.email });
  const [avatarPreview, setAvatarPreview] = useState(user.avatar || null);
  const [avatarBase64, setAvatarBase64] = useState(null);
  const [infoMsg, setInfoMsg] = useState({ type: '', text: '' });

  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatarPreview(ev.target.result);
      setAvatarBase64(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    setInfoMsg({ type: '', text: '' });
    try {
      updateProfile({ username: info.username, email: info.email, avatar: avatarBase64 });
      setInfoMsg({ type: 'success', text: t('auth', 'profileUpdated') });
    } catch (err) {
      setInfoMsg({ type: 'error', text: err.message });
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPwMsg({ type: '', text: '' });
    if (pwForm.newPassword.length < 6) {
      setPwMsg({ type: 'error', text: t('auth', 'passwordTooShort') });
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmNewPassword) {
      setPwMsg({ type: 'error', text: t('auth', 'passwordMismatch') });
      return;
    }
    try {
      updatePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      setPwMsg({ type: 'success', text: t('auth', 'passwordUpdated') });
      setPwForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch (err) {
      const msg = err.message === 'wrong_current_password'
        ? t('auth', 'wrongCurrentPassword')
        : err.message;
      setPwMsg({ type: 'error', text: msg });
    }
  };

  const initials = user.username?.charAt(0).toUpperCase();

  return (
    <div className="profile-page">
      <div className="container profile-container">

        {/* Profile Header Banner */}
        <div className="profile-banner glass-panel">
          <div className="profile-banner-bg"></div>
          <div className="profile-banner-content">
            {/* Avatar */}
            <div className="avatar-section">
              <div className="avatar-wrapper" onClick={() => fileInputRef.current?.click()}>
                {avatarPreview
                  ? <img src={avatarPreview} alt="avatar" className="avatar-img" />
                  : <div className="avatar-initials">{initials}</div>
                }
                <div className="avatar-overlay">
                  <Camera size={22} />
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden-input"
                onChange={handleAvatarChange}
                id="avatar-upload"
              />
              <p className="avatar-hint">{t('auth', 'changeAvatar')}</p>
            </div>

            <div className="profile-banner-info">
              <h1 className="profile-username">{user.username}</h1>
              <p className="profile-email">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="profile-grid">
          {/* Edit Info Card */}
          <div className="profile-card glass-panel">
            <h2 className="card-heading">
              <User size={20} />
              {t('auth', 'editProfile')}
            </h2>

            <form className="profile-form" onSubmit={handleInfoSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="p-username">{t('auth', 'username')}</label>
                <div className="input-wrapper">
                  <User size={17} className="input-icon" />
                  <input
                    id="p-username"
                    type="text"
                    className="form-input"
                    value={info.username}
                    onChange={e => setInfo(p => ({ ...p, username: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="p-email">{t('auth', 'email')}</label>
                <div className="input-wrapper">
                  <Mail size={17} className="input-icon" />
                  <input
                    id="p-email"
                    type="email"
                    className="form-input"
                    value={info.email}
                    onChange={e => setInfo(p => ({ ...p, email: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <Alert type={infoMsg.type} message={infoMsg.text} />

              <button type="submit" className="profile-submit-btn">
                {t('auth', 'saveChanges')}
              </button>
            </form>
          </div>

          {/* Change Password Card */}
          <div className="profile-card glass-panel">
            <h2 className="card-heading">
              <Lock size={20} />
              {t('auth', 'updatePassword')}
            </h2>

            <form className="profile-form" onSubmit={handlePasswordSubmit}>
              {[
                { id: 'p-cur', key: 'currentPassword', label: 'currentPassword' },
                { id: 'p-new', key: 'newPassword', label: 'newPassword' },
                { id: 'p-conf', key: 'confirmNewPassword', label: 'confirmNewPassword' },
              ].map(field => (
                <div className="form-group" key={field.id}>
                  <label className="form-label" htmlFor={field.id}>{t('auth', field.label)}</label>
                  <div className="input-wrapper">
                    <Lock size={17} className="input-icon" />
                    <input
                      id={field.id}
                      type={showPw ? 'text' : 'password'}
                      className="form-input"
                      value={pwForm[field.key]}
                      onChange={e => setPwForm(p => ({ ...p, [field.key]: e.target.value }))}
                      required
                    />
                  </div>
                </div>
              ))}

              <label className="show-pw-toggle">
                <input type="checkbox" checked={showPw} onChange={() => setShowPw(!showPw)} />
                <Eye size={15} />
                {showPw ? 'Ocultar contraseñas' : 'Mostrar contraseñas'}
              </label>

              <Alert type={pwMsg.type} message={pwMsg.text} />

              <button type="submit" className="profile-submit-btn">
                {t('auth', 'updatePassword')}
              </button>
            </form>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="danger-zone glass-panel">
          <h3 className="danger-title">Zona de peligro</h3>
          <p className="danger-desc">Esta acción cerrará tu sesión. Si deseas eliminar tu cuenta, contacta soporte.</p>
          <button
            className="danger-btn"
            onClick={() => { logout(); navigate('/'); }}
          >
            {t('auth', 'logout')}
          </button>
        </div>

      </div>
    </div>
  );
}
