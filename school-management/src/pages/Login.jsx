import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // 1. تجربة الدخول كـ مدير
    if (username === 'admin' && password === '123') {
      localStorage.setItem('role', 'admin');
      navigate('/admin');
    } 
    // 2. تجربة الدخول كـ ولي أمر
    else if (username === 'parent' && password === '123') {
      localStorage.setItem('role', 'parent');
      navigate('/parent');
    } 
    else {
      alert('خطأ! للتجربة اكتب: admin أو parent مع كلمة المرور 123');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f5f2eb', direction: 'rtl' }}>
      <form onSubmit={handleLogin} style={{ padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '300px' }}>
        <h2 style={{ textAlign: 'center', color: '#14301d' }}>🏫 تسجيل دخول النظام</h2>
        <p style={{ fontSize: '11px', color: '#888', textAlign: 'center' }}>التجربة: admin أو parent والرمز 123</p>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>اسم المستخدم:</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>كلمة المرور:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>

        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#14301d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>دخول للمنظومة</button>
      </form>
    </div>
  );
};

export default Login;
