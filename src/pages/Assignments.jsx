import { FileText, CheckCircle, Clock, UploadCloud, AlertCircle } from 'lucide-react';

const mockAssignments = [
  { id: 1, subject: "Physics", title: "Kinematics Numerical Set", assignedDate: "2024-04-10", dueDate: "2024-04-15", status: "Pending" },
  { id: 2, subject: "Computer Science", title: "C++ Functions Assignment", assignedDate: "2024-04-11", dueDate: "2024-04-14", status: "Overdue" },
  { id: 3, subject: "Mathematics", title: "Trigonometry Chapter 8", assignedDate: "2024-04-05", dueDate: "2024-04-08", status: "Submitted" },
  { id: 4, subject: "English", title: "Essay on Environmental Pollution", assignedDate: "2024-04-01", dueDate: "2024-04-05", status: "Graded", grade: "A+" },
];

export default function Assignments() {
  return (
    <div className="animate-fade-in">
      <div className="tabs">
        <button className="tab active">All Assignments</button>
        <button className="tab">Pending</button>
        <button className="tab">Submitted</button>
        <button className="tab">Overdue</button>
      </div>

      <div className="card">
        <div className="card-header border-b pb-4 mb-4">
          <div>
            <h2 className="card-title text-lg flex items-center gap-2">
              <FileText size={20} className="text-primary-400" /> Assignments & Homework
            </h2>
            <p className="card-subtitle mt-1">Submit your assignments before the due date</p>
          </div>
        </div>

        <div className="grid gap-4 mt-6">
          {mockAssignments.map(task => (
            <div key={task.id} className="assignment-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-bg-secondary text-primary-300 text-xs font-bold rounded-lg tracking-wider uppercase">
                    {task.subject}
                  </span>
                  
                  {task.status === 'Pending' && <span className="badge badge-warning"><Clock size={12}/> Pending</span>}
                  {task.status === 'Overdue' && <span className="badge badge-danger"><AlertCircle size={12}/> Overdue</span>}
                  {task.status === 'Submitted' && <span className="badge badge-info"><CheckCircle size={12}/> Submitted</span>}
                  {task.status === 'Graded' && <span className="badge badge-success"><CheckCircle size={12}/> Graded ({task.grade})</span>}
                </div>
                
                <h3 className="text-base font-bold text-text-primary mb-1">{task.title}</h3>
                
                <div className="flex items-center gap-4 text-xs font-medium text-text-muted mt-3">
                  <span className="flex items-center gap-1"><Calendar size={14}/> Assigned: {new Date(task.assignedDate).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1 text-danger-400"><Clock size={14}/> Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div>
                {(task.status === 'Pending' || task.status === 'Overdue') ? (
                  <button className="btn-login py-2 px-6 flex items-center gap-2 rounded-full whitespace-nowrap">
                    <UploadCloud size={16} /> Submit Work
                  </button>
                ) : (
                  <button className="px-6 py-2 bg-bg-glass text-text-primary hover:bg-bg-glass-hover transition-colors rounded-full text-sm font-semibold whitespace-nowrap">
                    View Submission
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Inline fallback icon just in case Calendar isn't imported from lucide-react above.
function Calendar({size=14}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
}
