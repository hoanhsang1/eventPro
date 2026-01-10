import React, { useState } from 'react';
import './LoginPage.css'; // Tạo file CSS riêng
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const [selectedRole, setSelectedRole] = useState('Sinh viên');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const roles = ['Sinh viên', 'Giảng viên', 'Quản lý'];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      role: selectedRole,
      email,
      password,
      rememberMe
    });
    // Xử lý đăng nhập ở đây
  };

  // Route-based navigation will show RegisterPage

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Tiêu đề */}
        <div className="login-header">
          <h1>Đăng nhập</h1>
          <p className="welcome-text">Chào mừng trở lại! Vui lòng đăng nhập để tiếp tục.</p>
          <div className="divider"></div>
        </div>

        {/* Form đăng nhập */}
        <form onSubmit={handleSubmit}>
          {/* Chọn vai trò */}
          <div className="form-section">
            <h2 className="section-title">Đăng nhập với vai trò</h2>
            <div className="role-buttons">
              {roles.map((role) => (
                <button
                  key={role}
                  type="button"
                  className={`role-btn ${selectedRole === role ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role)}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Email */}
          <div className="form-section">
            <label className="input-label">Email</label>
            <input
              type="email"
              placeholder="your.email@university.edu.vn"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Mật khẩu */}
          <div className="form-section">
            <label className="input-label">Mật khẩu</label>
            <input
              type="password"
              placeholder="••••••••"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Ghi nhớ & Quên mật khẩu */}
          <div className="form-section remember-section">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              <span>Ghi nhớ đăng nhập</span>
            </label>
            <a href="#" className="forgot-link">Quên mật khẩu?</a>
          </div>

          {/* Nút đăng nhập chính */}
          <button type="submit" className="login-btn">Đăng nhập</button>
        </form>

        {/* Phần đăng nhập với tài khoản khác */}
        <div className="alternative-login">
          <div className="divider-with-text">
            <span>Hoặc đăng nhập với</span>
          </div>
          <div className="social-login">
            <button className="social-btn google-btn">
              <span className="social-icon">G</span>
              Google
            </button>
            <button className="social-btn microsoft-btn">
              <span className="social-icon">M</span>
              Microsoft
            </button>
          </div>
        </div>

        {/* Đăng ký */}
        <div className="register-section">
          <p>Chưa có tài khoản? <Link to="/register" className="register-link">Đăng ký ngay</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;