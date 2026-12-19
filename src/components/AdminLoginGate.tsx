import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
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
  const { language, setLanguage, backendStatus } = useStore();
  const isVi = language === 'vi';

  const [email, setEmail] = useState('admin@maisonsolene.com');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setErrorMsg(
        isVi ? 'Vui lòng nhập đầy đủ email và mật khẩu quản trị.' : 'Please enter both email and password.'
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
              ? 'Tài khoản khách hàng (Customer) không có quyền truy cập cổng Quản trị.'
              : 'Customer accounts do not have permission to access the Admin Portal.'
          );
          return;
        }
        onAuthenticated(apiRes.data);
        return;
      }

      // If Backend returned explicit 401/403, surface invalid credentials immediately
      if (apiRes.status === 401 || apiRes.status === 403) {
        setErrorMsg(
          isVi ? 'Email hoặc mật khẩu không chính xác.' : 'Invalid administrator email or password.'
        );
        return;
      }

      // Offline / Vitest fallback against seeded accounts
      const localAccount = OFFLINE_DEMO_ACCOUNTS[cleanEmail];
      if (!localAccount || localAccount.password !== password) {
        setErrorMsg(
          isVi ? 'Email hoặc mật khẩu không chính xác.' : 'Invalid administrator email or password.'
        );
        return;
      }
      if (localAccount.user.role !== 'admin' && localAccount.user.role !== 'staff') {
        setErrorMsg(
          isVi
            ? 'Tài khoản khách hàng (Customer) không có quyền truy cập cổng Quản trị.'
            : 'Customer accounts do not have permission to access the Admin Portal.'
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

  const quickFill = (targetEmail: string, targetPass: string) => {
    setEmail(targetEmail);
    setPassword(targetPass);
    setErrorMsg('');
  };

  return (
    <div className="ms-admin-login-shell">
      <div className="ms-admin-login-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ms-muted)',
            }}
          >
            <ArrowLeft size={13} />
            <span>{isVi ? 'Về Cửa Hàng' : 'Storefront'}</span>
          </Link>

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
          <h1 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)', marginBottom: '6px' }}>
            {isVi ? 'Đăng Nhập Quản Trị Viên' : 'Admin Portal Sign In'}
          </h1>
          <p style={{ fontSize: '12.5px', color: 'var(--ms-muted)', lineHeight: 1.55 }}>
            {isVi
              ? 'Xác thực JWT & Phân quyền vai trò (Super Admin / CSKH Staff)'
              : 'JWT Authentication & Role-Based Access Control (Super Admin / CSKH Staff)'}
          </p>
          <div style={{ marginTop: '10px' }}>
            <span className={`ms-admin-badge ${backendStatus.connected ? 'is-green' : 'is-amber'}`}>
              <ShieldCheck size={12} />
              {backendStatus.connected
                ? `FastAPI JWT · ${backendStatus.dbEngine}`
                : isVi
                  ? 'Chế độ cục bộ (Demo Auth)'
                  : 'Local Demo Auth'}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label
              htmlFor="ms-admin-email"
              style={{ display: 'block', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px' }}
            >
              {isVi ? 'Email Quản Trị' : 'Admin Email'}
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
              style={{ display: 'block', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '6px' }}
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
                  ? 'Đang xác thực JWT...'
                  : 'Authenticating JWT...'
                : isVi
                  ? 'ĐĂNG NHẬP CỔNG QUẢN TRỊ'
                  : 'SIGN IN TO ADMIN CONSOLE'}
            </span>
          </button>
        </form>

        {/* Demo role quick-fill helper for thesis defense */}
        <div
          style={{
            marginTop: '22px',
            paddingTop: '16px',
            borderTop: '1px solid var(--ms-border)',
          }}
        >
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--ms-muted)',
              marginBottom: '10px',
            }}
          >
            <KeyRound size={12} />
            <span>{isVi ? 'Điền nhanh tài khoản Demo đồ án' : 'Quick-Fill Thesis Demo Accounts'}</span>
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              className="ms-btn-outline"
              style={{ fontSize: '11px', minHeight: '36px', paddingInline: '10px' }}
              onClick={() => quickFill('admin@maisonsolene.com', 'Admin@2026')}
            >
              Super Admin (7 Tabs)
            </button>
            <button
              type="button"
              className="ms-btn-outline"
              style={{ fontSize: '11px', minHeight: '36px', paddingInline: '10px' }}
              onClick={() => quickFill('cskh@maisonsolene.com', 'Staff@2026')}
            >
              CSKH Staff (4 Tabs)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
