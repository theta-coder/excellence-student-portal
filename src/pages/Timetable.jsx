import { Clock } from 'lucide-react';
import { timetableData } from '../data/mockData';

export default function Timetable() {
  return (
    <div className="animate-fade-in">
      <div className="card">
        <div className="card-header border-b pb-4 mb-6">
          <div>
            <h2 className="card-title text-lg flex items-center gap-2">
              <Clock size={20} className="text-primary-400" /> Weekly Timetable
            </h2>
            <p className="card-subtitle text-sm text-text-muted mt-1">Class 10th - Section A</p>
          </div>
          <button className="badge badge-primary" style={{ padding: '8px 16px' }}>Print / Download</button>
        </div>

        <div className="timetable-wrapper">
          <div className="timetable-grid" style={{ gridTemplateColumns: '120px repeat(7, 1fr)' }}>
            {/* Timeline Header row */}
          <div className="timetable-header bg-bg-secondary align-middle flex items-center justify-center font-bold">Time</div>
          <div className="timetable-header">08:00 - 08:45<br/><span className="text-xs font-normal text-text-muted">Period 1</span></div>
          <div className="timetable-header">08:45 - 09:30<br/><span className="text-xs font-normal text-text-muted">Period 2</span></div>
          <div className="timetable-header">09:30 - 10:15<br/><span className="text-xs font-normal text-text-muted">Period 3</span></div>
          <div className="timetable-header">10:15 - 10:45<br/><span className="text-xs font-normal text-text-muted">Break Time</span></div>
          <div className="timetable-header">10:45 - 11:30<br/><span className="text-xs font-normal text-text-muted">Period 4</span></div>
          <div className="timetable-header">11:30 - 12:15<br/><span className="text-xs font-normal text-text-muted">Period 5</span></div>
          <div className="timetable-header">12:15 - 01:00<br/><span className="text-xs font-normal text-text-muted">Period 6</span></div>

          {/* Days Data Rows */}
          {timetableData.map((row, idx) => (
            <div key={idx} style={{ display: 'contents' }}>
              <div className="timetable-time bg-bg-secondary text-base text-primary-400">{row.day}</div>
              
              {row.periods.map((period, pIdx) => (
                <div key={pIdx} className={`timetable-cell ${period === 'Break' ? 'break-cell' : ''}`}>
                  <span className="timetable-subject font-bold text-sm tracking-wide">{period}</span>
                  {period !== 'Break' && period !== '-' && (
                    <span className="timetable-teacher text-xs mt-1 bg-bg-primary px-2 py-1 rounded">Room {101 + pIdx}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}
