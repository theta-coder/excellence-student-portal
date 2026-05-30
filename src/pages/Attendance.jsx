import { CheckCircle2, XCircle, AlertTriangle, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';

export default function Attendance() {
  const [currentMonth, setCurrentMonth] = useState('April 2024');

  // Helper to generate a calendar mock
  const generateCalendar = () => {
    const days = [];
    const emptyDays = 1; // start on Tuesday
    
    // Add empty padding for first week
    for (let i = 0; i < emptyDays; i++) {
      days.push({ id: `empty-${i}`, type: 'empty', num: '' });
    }
    
    // Add days
    for (let i = 1; i <= 30; i++) {
      let type = 'present';
      if (i === 15 || i === 22) type = 'absent';
      if (i === 5) type = 'late';
      if (i % 7 === 6 || i % 7 === 0) type = 'holiday'; // Weekends
      
      let isToday = i === 12; // let today be 12th
      
      days.push({ id: i, type, num: i, isToday });
    }
    return days;
  };

  const calendarDays = generateCalendar();

  return (
    <div className="animate-fade-in">
      {/* Overview Cards */}
      <div className="grid-3 mb-6">
        <div className="stat-card" style={{ '--stat-color-start': '#10b981', '--stat-color-end': '#059669' }}>
          <div className="stat-card-header">
            <span className="stat-card-label">Total Present</span>
            <div className="stat-card-icon" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#10b981' }}>
              <CheckCircle2 size={24} />
            </div>
          </div>
          <div className="stat-card-value">145 Days</div>
          <div className="stat-card-change positive">92% Average</div>
        </div>

        <div className="stat-card" style={{ '--stat-color-start': '#ef4444', '--stat-color-end': '#dc2626' }}>
          <div className="stat-card-header">
            <span className="stat-card-label">Total Absent</span>
            <div className="stat-card-icon" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
              <XCircle size={24} />
            </div>
          </div>
          <div className="stat-card-value">8 Days</div>
        </div>

        <div className="stat-card" style={{ '--stat-color-start': '#f59e0b', '--stat-color-end': '#d97706' }}>
          <div className="stat-card-header">
            <span className="stat-card-label">Total Late</span>
            <div className="stat-card-icon" style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b' }}>
              <AlertTriangle size={24} />
            </div>
          </div>
          <div className="stat-card-value">3 Days</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header border-b pb-4 mb-4">
          <div>
            <h2 className="card-title text-lg flex items-center gap-2">
              <CalendarIcon size={20} className="text-primary-400" /> Monthly View
            </h2>
            <p className="card-subtitle text-sm text-text-muted mt-1">{currentMonth}</p>
          </div>
          <select className="form-input" style={{ width: 'auto', padding: '8px 16px', fontSize: '0.9rem' }} value={currentMonth} onChange={e => setCurrentMonth(e.target.value)}>
            <option>April 2024</option>
            <option>March 2024</option>
            <option>February 2024</option>
          </select>
        </div>

        <div className="flex gap-4 mb-6 mt-2">
          <span className="badge badge-success"><div className="w-2 h-2 rounded-full bg-success-500 mr-2"></div> Present</span>
          <span className="badge badge-danger"><div className="w-2 h-2 rounded-full bg-danger-500 mr-2"></div> Absent</span>
          <span className="badge badge-warning"><div className="w-2 h-2 rounded-full bg-warning-500 mr-2"></div> Late</span>
          <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-400)', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <div className="w-2 h-2 rounded-full bg-primary-500 mr-2"></div> Holiday
          </span>
        </div>

        <div className="attendance-calendar">
          {/* Days Header */}
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div key={day} className="calendar-day-header">{day}</div>
          ))}

          {/* Calendar Grid */}
          {calendarDays.map((day) => (
            <div 
              key={day.id} 
              className={`calendar-day ${day.type} ${day.isToday ? 'today' : ''}`}
            >
              {day.num}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
