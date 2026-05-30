import { BookOpen, Search, Filter } from 'lucide-react';

const mockBooks = [
  { id: 1, title: 'Concept of Physics Vol-1', author: 'H.C. Verma', category: 'Physics', status: 'Available', coverColor: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
  { id: 2, title: 'Advanced Engineering Mathematics', author: 'Erwin Kreyszig', category: 'Mathematics', status: 'Issued by you', due: '2024-04-15', coverColor: 'linear-gradient(135deg, #10b981, #059669)' },
  { id: 3, title: 'Organic Chemistry', author: 'Morrison & Boyd', category: 'Chemistry', status: 'Available', coverColor: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { id: 4, title: 'Data Structures and Algorithms', author: 'Cormen', category: 'Computer', status: 'Not Available', coverColor: 'linear-gradient(135deg, #6366f1, #4f46e5)' },
  { id: 5, title: 'English Grammar in Use', author: 'Raymond Murphy', category: 'English', status: 'Available', coverColor: 'linear-gradient(135deg, #ec4899, #db2777)' },
  { id: 6, title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', status: 'Available', coverColor: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }
];

export default function Library() {
  return (
    <div className="animate-fade-in">
      <div className="card mb-6 overflow-visible">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-border-color">
          <div>
            <h2 className="card-title text-lg flex items-center gap-2">
              <BookOpen size={20} className="text-primary-400" /> Digital Library
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="form-input-wrapper w-64">
              <Search size={16} className="form-input-icon ml-1" />
              <input type="text" className="form-input text-sm py-2" placeholder="Search books, authors..." />
            </div>
            <button className="p-2 border border-border-color rounded-lg bg-bg-glass hover:bg-bg-glass-hover text-text-secondary transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockBooks.map(book => (
          <div key={book.id} className="book-card border border-border-color hover:border-border-hover relative overflow-hidden group">
            
            {/* The Book Cover Mock */}
            <div className="book-cover shadow-lg group-hover:scale-105 transition-transform duration-300" style={{ background: book.coverColor }}>
              <span className="text-white opacity-40 uppercase text-xs font-bold tracking-widest block transform -rotate-90">
                {book.category}
              </span>
            </div>

            <div className="book-info flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-text-primary text-sm font-bold leading-tight mb-1">{book.title}</h4>
                <p className="text-text-muted text-xs font-medium">By {book.author}</p>
                <div className="mt-3">
                  <span className="px-2 py-1 bg-bg-glass border border-border-color text-xs rounded-md text-text-secondary font-semibold">
                    {book.category}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 pt-3 border-t border-border-color flex items-center justify-between">
                <div>
                  {book.status === 'Available' && <span className="text-success-400 text-xs font-bold flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-success-500"></div> Available</span>}
                  {book.status === 'Not Available' && <span className="text-danger-400 text-xs font-bold flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-danger-500"></div> Unavailable</span>}
                  {book.status === 'Issued by you' && <span className="text-warning-400 text-xs font-bold flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-warning-500"></div> Due: {book.due}</span>}
                </div>
                {book.status === 'Available' && (
                  <button className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-colors uppercase tracking-wider">
                    Reserve
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
