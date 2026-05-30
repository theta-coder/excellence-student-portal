import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, CreditCard, BookOpen, Clock, 
  Calendar, FileText, Bell, Menu, X, LogOut, ChevronRight
} from 'lucide-react';
import { studentData } from '../data/mockData';

export default function Layout({ student, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Fee details', path: '/fees', icon: CreditCard },
    { name: 'Attendance', path: '/attendance', icon: Calendar },
    { name: 'Timetable', path: '/timetable', icon: Clock },
    { name: 'Assignments', path: '/assignments', icon: FileText },
    { name: 'Library', path: '/library', icon: BookOpen },
  ];

  return (
    <div className="app-layout">
      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'show' : ''}`} 
        onClick={closeSidebar}
      ></div>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">
            <BookOpen size={24} color="white" />
          </div>
          <span className="sidebar-logo-text">Student Portal</span>
        </div>

        <div className="sidebar-profile">
          <div className="sidebar-profile-card">
            <div className="sidebar-avatar">
              {student?.name?.charAt(0)}{student?.name?.split(' ')[1]?.charAt(0)}
            </div>
            <div className="sidebar-profile-info">
              <div className="sidebar-profile-name">{student?.name}</div>
              <div className="sidebar-profile-class">{student?.class} - {student?.section}</div>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-title">Main Menu</div>
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path} 
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={closeSidebar}
            >
              <span className="sidebar-link-icon"><item.icon size={18} /></span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-logout" onClick={onLogout}>
            <span className="sidebar-link-icon"><LogOut size={18} /></span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <div className="header-left">
            <button className="header-menu-btn" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            <div className="header-title">
              <h1>Welcome Back, {student?.name?.split(' ')[0]} 👋</h1>
              <p>Here is what's happening today.</p>
            </div>
          </div>
          
          <div className="header-right">
            <div className="header-date">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <button className="header-btn">
              <Bell size={20} />
              <div className="notification-dot"></div>
            </button>
          </div>
        </header>

        <div className="page-content">
          <Outlet context={{ student }} />
        </div>
      </main>
    </div>
  );
}
