import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Activity, CheckCircle2, AlertCircle, 
  Calendar, Clock, BookOpen, ChevronRight, MoreHorizontal
} from 'lucide-react';
import { assignmentsData, timetableData } from '../data/mockData';
import { useOutletContext } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { name: 'Sep', score: 65 },
  { name: 'Oct', score: 72 },
  { name: 'Nov', score: 68 },
  { name: 'Dec', score: 85 },
  { name: 'Jan', score: 82 },
  { name: 'Feb', score: 90 },
  { name: 'Mar', score: 94 },
];

export default function Dashboard() {
  const { student } = useOutletContext();
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!student?.id) return;
    fetch(`/api/student-portal/${student.id}/dashboard`)
      .then(res => res.json())
      .then(data => {
        setStats(data.stats || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [student]);

  const getIcon = (label) => {
    switch(label) {
      case "Overall Attendance": return <Activity size={20} color="white" />;
      case "Total Assignments": return <BookOpen size={20} color="white" />;
      case "Fee Status": return <CheckCircle2 size={20} color="white" />;
      case "Current Rank": return <TrendingUp size={20} color="white" />;
      default: return <Activity size={20} color="white" />;
    }
  };

  if (!student) return <div className="p-5">Loading...</div>;

  return (
    <div className="animate-fade-in">
      {/* Profile Banner */}
      <div className="profile-banner">
        <div className="profile-banner-content">
          <div className="profile-avatar-lg">
            {student.name?.charAt(0)}{student.name?.split(' ')[1]?.charAt(0)}
          </div>
          <div className="profile-banner-info">
            <h2>{student.name}</h2>
            <div className="profile-banner-meta">
              <span><BookOpen size={14} /> {student.class} - {student.section}</span>
              <span><AlertCircle size={14} /> Roll No: {student.rollNo}</span>
              <span><Activity size={14} /> Admission: {student.admissionNo}</span>
            </div>
            
            <div className="profile-detail-grid" style={{ marginTop: '20px' }}>
              <div className="profile-detail-item">
                <span className="profile-detail-label">Father's Name</span>
                <span className="profile-detail-value">{student.fatherName}</span>
              </div>
              <div className="profile-detail-item">
                <span className="profile-detail-label">Branch</span>
                <span className="profile-detail-value">{student.branch}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {!loading && stats.map((stat, idx) => (
          <div className="stat-card" key={idx} style={{ '--stat-color-start': stat.colorStart, '--stat-color-end': stat.colorEnd }}>
            <div className="stat-card-header">
              <span className="stat-card-label">{stat.label}</span>
              <div className="stat-card-icon" style={{ background: `linear-gradient(135deg, ${stat.colorStart}, ${stat.colorEnd})` }}>
                {getIcon(stat.label)}
              </div>
            </div>
            <div className="stat-card-value">{stat.value}</div>
            <div className={`stat-card-change ${stat.isPositive ? 'positive' : 'negative'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2-1">
        {/* Main Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Performance Chart */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Academic Performance</h3>
                <p className="card-subtitle">Your score trend over the last 7 months</p>
              </div>
              <select className="form-input" style={{ width: 'auto', padding: '6px 12px', fontSize: '0.8rem' }}>
                <option>All Subjects</option>
                <option>Mathematics</option>
                <option>Physics</option>
              </select>
            </div>
            <div style={{ height: '240px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }}
                    itemStyle={{ color: '#818cf8', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Timetable Overview */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Today's Schedule</h3>
                <p className="card-subtitle">Monday, {new Date().toLocaleDateString()}</p>
              </div>
              <button className="badge badge-primary">View Full</button>
            </div>
            <div className="timetable-grid">
              <div className="timetable-header">Time</div>
              <div className="timetable-header">08:00 - 08:45</div>
              <div className="timetable-header">08:45 - 09:30</div>
              <div className="timetable-header">09:30 - 10:15</div>
              <div className="timetable-header">10:15 - 10:45</div>
              <div className="timetable-header">10:45 - 11:30</div>
              <div className="timetable-header">11:30 - 12:15</div>
              
              <div className="timetable-time">Mon</div>
              {timetableData[0].periods.map((period, idx) => (
                <div key={idx} className={`timetable-cell ${period === 'Break' ? 'break-cell' : ''}`}>
                  <span className="timetable-subject">{period}</span>
                  {period !== 'Break' && period !== '-' && <span className="timetable-teacher">Room {101 + idx}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Recent Assignments */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Pending Assignments</h3>
              <button className="header-btn" style={{ width: '28px', height: '28px' }}><MoreHorizontal size={16} /></button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {assignmentsData.map(assignment => (
                <div key={assignment.id} className="assignment-card">
                  <div className="assignment-header">
                    <div>
                      <h4 className="assignment-title">{assignment.title}</h4>
                      <p className="assignment-subject">{assignment.subject}</p>
                    </div>
                    <span className={`badge ${assignment.status === 'Submitted' ? 'badge-success' : 'badge-warning'}`}>
                      {assignment.status}
                    </span>
                  </div>
                  <div className="assignment-footer">
                    <span className="assignment-due">
                      <Clock size={12} /> Due: {assignment.dueDate}
                    </span>
                    <button style={{ color: 'var(--primary-400)', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                      View <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
