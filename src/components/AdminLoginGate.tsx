import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';
import { apiAuthLogin, type AuthLoginResponse } from '../services/api';

interface AdminLoginGateProps {
  onAuthenticated: (session: AuthLoginResponse) => void;
}

const OFFLINE_DEMO_ACCOUNTS: Record<string, { password: string; user: AuthLoginResponse['user'] }> = {
  'admin@maisonsolene.com': {
    password: 'Admin@2026',
    user: {
      id: 1,
      email: 'admin@maisonsolene.com',
      fullName: 'Maison Solène Super Admin',
      role: 'admin',
      city: 'TP. Hồ Chí Minh',
    },
  },
  'cskh@maisonsolene.com': {
    password: 'Staff@2026',
    user: {
      id: 2,
      email: 'cskh@maisonsolene.com',
      fullName: 'Lan Anh — CSKH',
      role: 'staff',
      city: 'Hà Nội',
    },
  },
  'guest@maisonsolene.com': {
    password: 'Client@2026',
    user: {
      id: 3,
      email: 'guest@maisonsolene.com',
      fullName: 'Claire Laurent',
      role: 'customer',
      city: 'TP. Hồ Chí Minh',
    },
  },
};

export const AdminLoginGate: React.FC<AdminLoginGateProps> = ({ onAuthenticated }) => {
  const { language, setLanguage } = useStore();
  const isVi = language === 'vi';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setErrorMsg(
        isVi ? 'Vui lòng nhập đầy đủ email và mật khẩu.' : 'Please enter both email and password.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const apiRes = await apiAuthLogin(cleanEmail, password);

      if (apiRes.ok) {
        if (apiRes.data.user.role !== 'admin' && apiRes.data.user.role !== 'staff') {
          setErrorMsg(
            isVi
              ? 'Tài khoản khách hàng không có quyền truy cập trang này.'
              : 'Customer accounts do not have permission to access this area.'
          );
          return;
        }
        onAuthenticated(apiRes.data);
        return;
      }

      if (apiRes.status === 401 || apiRes.status === 403) {
        setErrorMsg(
          isVi ? 'Email hoặc mật khẩu không chính xác.' : 'Invalid email or password.'
        );
        return;
      }

      const localAccount = OFFLINE_DEMO_ACCOUNTS[cleanEmail];
      if (!localAccount || localAccount.password !== password) {
        setErrorMsg(
          isVi ? 'Email hoặc mật khẩu không chính xác.' : 'Invalid email or password.'
        );
        return;
      }
      if (localAccount.user.role !== 'admin' && localAccount.user.role !== 'staff') {
        setErrorMsg(
          isVi
            ? 'Tài khoản khách hàng không có quyền truy cập trang này.'
            : 'Customer accounts do not have permission to access this area.'
        );
        return;
      }
      onAuthenticated({
        token: `local-jwt-${localAccount.user.role}-${Date.now()}`,
        user: localAccount.user,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="ms-admin-login-shell">
      <div className="ms-admin-login-card">
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'inline-flex', border: '1px solid var(--ms-border)', borderRadius: '4px', overflow: 'hidden' }}>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              style={{
                padding: '4px 9px',
                fontSize: '11px',
                fontWeight: 600,
                background: language === 'en' ? 'var(--ms-navy)' : '#FFFFFF',
                color: language === 'en' ? '#FFFFFF' : 'var(--ms-navy)',
              }}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('vi')}
              style={{
                padding: '4px 9px',
                fontSize: '11px',
                fontWeight: 600,
                background: language === 'vi' ? 'var(--ms-navy)' : '#FFFFFF',
                color: language === 'vi' ? '#FFFFFF' : 'var(--ms-navy)',
              }}
            >
              VI
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '26px' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '12px' }}>
            <BrandLogo variant="monogram" tone="gold" size="md" />
          </div>
          <h1 className="ms-serif" style={{ fontSize: '32px', color: 'var(--ms-navy)' }}>
            {isVi ? 'Đăng Nhập Quản Trị Viên' : 'Admin Sign In'}
          </h1>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="ms-admin-email"
              style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#041E3A', marginBottom: '7px' }}
            >
              Email
            </label>
            <input
              id="ms-admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@maisonsolene.com"
              className="ms-input"
              required
            />
          </div>

          <div>
            <label
              htmlFor="ms-admin-password"
              style={{ display: 'block', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#041E3A', marginBottom: '7px' }}
            >
              {isVi ? 'Mật Khẩu' : 'Password'}
            </label>
            <input
              id="ms-admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="ms-input"
              required
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              style={{
                padding: '10px 12px',
                fontSize: '12.5px',
                background: 'rgba(155, 44, 44, 0.08)',
                border: '1px solid rgba(155, 44, 44, 0.28)',
                color: '#9B2C2C',
                borderRadius: '4px',
              }}
            >
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="ms-btn-primary ms-btn-full"
            style={{ marginTop: '4px', gap: '8px' }}
          >
            <Lock size={14} />
            <span>
              {submitting
                ? isVi
                  ? 'Đang đăng nhập...'
                  : 'Signing in...'
                : isVi
                  ? 'ĐĂNG NHẬP'
                  : 'SIGN IN'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
