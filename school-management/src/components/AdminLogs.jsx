
const AdminLogs = () => {
    // 📋 سجل العمليات الحية (Audit Log) الذي يراقب النظام بدقة ويحدد التوقيت الفعلي
    const logs = [
      { id: 1, user: 'الموجه العام', action: 'تعديل حالة غياب المعلم حازم المنصور', time: 'اليوم - 10:15 صباحاً', type: 'تعديل حضور' },
      { id: 2, user: 'المحاسب المالي', action: 'تثبيت دفعة قسط الطالب أحمد محمود العلي بقيمة 300$', time: 'اليوم - 09:30 صباحاً', type: 'إجراء مالي' },
      { id: 3, user: 'الموجه العام', action: 'تسجيل ملف طالب جديد بالسيستم (يوسف الحامد)', time: 'أمس - 01:45 ظهراً', type: 'إدخال بيانات' },
      { id: 4, user: 'نظام الأمان الإلكتروني', action: 'محاولة دخول فاشلة لحساب المدير من عنوان IP غير معروف', time: 'أمس - 11:12 ليلاً', type: 'تنبيه أمان ⚠️' }
    ];
  
    return (
      <div>
        <h2 style={{ color: '#14301d', marginBottom: '10px' }}>📋 سجلات النظام ومراقبة التعديلات (Audit Logs)</h2>
        <p style={{ color: '#555', marginBottom: '25px' }}>تقرير الشفافية المركزي لمراقبة العمليات الحية التي تمت من قبل بقية الرتب والمستخدمين على الشبكة:</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {logs.map(log => (
            <div key={log.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              backgroundColor: 'white', 
              padding: '18px 25px', 
              borderRadius: '10px', 
              borderRight: log.type.includes('أمان') ? '6px solid #c62828' : '6px solid #14301d', // تمييز تنبيه الأمان باللون الأحمر العاجل
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
              wrap: 'wrap',
              gap: '15px'
            }}>
              <div>
                <span style={{ 
                  fontSize: '11px', 
                  fontWeight: 'bold', 
                  color: log.type.includes('أمان') ? '#c62828' : '#14301d', 
                  backgroundColor: log.type.includes('أمان') ? '#ffebee' : '#e8f5e9', 
                  padding: '4px 10px', 
                  borderRadius: '50px', 
                  marginLeft: '15px' 
                }}>{log.type}</span>
                <b style={{ color: '#333', fontSize: '15px' }}>{log.user}: </b>
                <span style={{ color: '#555', fontSize: '15px' }}>{log.action}</span>
              </div>
              <span style={{ fontSize: '13px', color: '#888', fontWeight: '500' }}>{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default AdminLogs;
  