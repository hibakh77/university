import { useState } from 'react';

const AdminApprovals = () => {
  // 📝 مصفوفة العلامات النهائية للمواد المرفوعة بانتظار الـ Check والاعتماد
  const [grades, setGrades] = useState([
    { id: 1, subject: 'الرياضيات - الصف العاشر العلمي', teacher: 'أستاذ مصطفى الأحمد', status: 'بانتظار الاعتماد' },
    { id: 2, subject: 'الفيزياء - الثاني عشر العلمي', teacher: 'أستاذ سامر العلي', status: 'بانتظار الاعتماد' },
    { id: 3, subject: 'اللغة العربية - الصف الحادي عشر', teacher: 'آنسة رشا الحمصي', status: 'بانتظار الاعتماد' }
  ]);

  // 🗓️ مصفوفة الجداول الامتحانية التي يولدها وينشئها المدير مركزيّاً
  const [exams, setExams] = useState([
    { id: 1, class: 'العاشر العلمي', subject: 'اللغة العربية', date: '2026-06-01', time: '09:00 صباحاً' },
    { id: 2, class: 'الثاني عشر العلمي', subject: 'الرياضيات', date: '2026-06-03', time: '09:00 صباحاً' }
  ]);

  // متغيرات إدخال بيانات الامتحان الجديد
  const [newClass, setNewClass] = useState('');
  const [newSubject, setNewSubject] = useState('');
  const [newDate, setNewDate] = useState('');

  // دالة إنشاء وإدراج مادة امتحانية جديدة بالجدول فوراً
  const handleAddExam = (e) => {
    e.preventDefault();
    if (!newClass || !newSubject || !newDate) {
      alert('الرجاء تعبئة كافة الحقول (الصف، المادة، والتاريخ) لإنشاء جدول امتحاني سليم!');
      return;
    }

    const newExam = {
      id: exams.length + 1,
      class: newClass,
      subject: newSubject,
      date: newDate,
      time: '09:00 صباحاً' // توقيت الامتحان الافتراضي الموحد للمدرسة
    };

    setExams([...exams, newExam]); // تحديث مصفوفة الجداول تفاعلياً أمام المستخدم
    
    // تنظيف الخانات بعد الحفظ
    setNewClass('');
    setNewSubject('');
    setNewDate('');
  };

  return (
    <div>
      {/* 📑 القسم الأول: اعتماد العلامات النهائية */}
      <h2 style={{ color: '#14301d', marginBottom: '10px' }}>✔️ اعتماد وتثبيت العلامات النهائية للمواد</h2>
      <p style={{ color: '#555', marginBottom: '20px' }}>مراجعة وتثبيت درجات ومعدلات الطلاب المرفوعة من قبل الهيئة التدريسية:</p>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', marginBottom: '45px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
        <thead>
          <tr style={{ backgroundColor: '#14301d', color: 'white' }}>
            <th style={{ padding: '15px', textAlign: 'right' }}>المادة والصف الدراسي</th>
            <th style={{ padding: '15px', textAlign: 'right' }}>المعلم المدرس</th>
            <th style={{ padding: '15px', textAlign: 'center' }}>حالة التدقيق</th>
            <th style={{ padding: '15px', textAlign: 'center' }}>القرار الإداري</th>
          </tr>
        </thead>
        <tbody>
          {grades.map(g => (
            <tr key={g.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '15px', fontWeight: 'bold', color: '#333' }}>{g.subject}</td>
              <td style={{ padding: '15px', color: '#555' }}>{g.teacher}</td>
              <td style={{ padding: '15px', textAlign: 'center' }}>
                <span style={{
                  padding: '4px 12px', borderRadius: '50px', fontSize: '13px', fontWeight: 'bold',
                  backgroundColor: g.status.includes('الاعتماد') ? '#fff3e0' : '#e8f5e9',
                  color: g.status.includes('الاعتماد') ? '#e65100' : '#2e7d32'
                }}>{g.status}</span>
              </td>
              <td style={{ padding: '15px', textAlign: 'center' }}>
                {g.status === 'بانتظار الاعتماد' ? (
                  <button 
                    onClick={() => setGrades(grades.map(item => item.id === g.id ? { ...item, status: '✔️ تم الاعتماد النهائي' } : item))}
                    style={{ padding: '6px 15px', backgroundColor: '#14301d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}
                  >
                    ✔️ موافقة واعتماد
                  </button>
                ) : (
                  <span style={{ color: '#2e7d32', fontWeight: 'bold', fontSize: '14px' }}>معتمد رسميّاً بالسيستم</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🗓️ القسم الثاني: إنشاء وإدارة الجداول الامتحانية */}
      <h2 style={{ color: '#14301d', marginBottom: '10px' }}>🗓️ إنشاء وتوليد الجداول الامتحانية الرسمية</h2>
      <p style={{ color: '#555', marginBottom: '20px' }}>إدراج وتحديد مواعيد اختبارات المواد والصفوف ليتسنى لأولياء الأمور والطلاب الاطلاع عليها:</p>
      
      <form onSubmit={handleAddExam} style={{
        display: 'flex', gap: '15px', backgroundColor: 'white', padding: '25px', borderRadius: '10px',
        marginBottom: '25px', alignItems: 'flex-end', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', wrap: 'wrap'
      }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '14px' }}>المرحلة / الصف المالي:</label>
          <input type="text" value={newClass} onChange={e => setNewClass(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} placeholder="مثال: الحادي عشر العلمي" />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '14px' }}>المادة الامتحان:</label>
          <input type="text" value={newSubject} onChange={e => setNewSubject(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} placeholder="مثال: علم الأحياء" />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333', fontSize: '14px' }}>تاريخ الاختبار المقرر:</label>
          <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
        </div>
        <button type="submit" style={{ padding: '12px 20px', backgroundColor: '#14301d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
          ➕ إدراج وتثبيت بالجدول
        </button>
      </form>

      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
        <thead>
          <tr style={{ backgroundColor: '#234e32', color: 'white', textAlign: 'right' }}>
            <th style={{ padding: '12px 15px' }}>المرحلة المستهدفة</th>
            <th style={{ padding: '12px 15px' }}>المادة الدراسية</th>
            <th style={{ padding: '12px 15px' }}>التاريخ المعتمد</th>
            <th style={{ padding: '12px 15px', textAlign: 'center' }}>التوقيت الافتراضي</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((e, idx) => (
            <tr key={e.id} style={{ borderBottom: '1px solid #eee', backgroundColor: idx % 2 === 0 ? '#fdfbf7' : 'white' }}>
              <td style={{ padding: '14px 15px', fontWeight: 'bold', color: '#333' }}>{e.class}</td>
              <td style={{ padding: '14px 15px', color: '#555' }}>{e.subject}</td>
              <td style={{ padding: '14px 15px', color: '#851c1c', fontWeight: 'bold' }}>{e.date}</td>
              <td style={{ padding: '14px 15px', textAlign: 'center', color: '#666' }}>{e.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminApprovals;
