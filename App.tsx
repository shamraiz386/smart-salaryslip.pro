import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './components/Common/NotificationSystem';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import EmployeeManagement from './components/Employees/EmployeeManagement';
import LeaveManagement from './components/Leave/LeaveManagement';
import AttendanceManagement from './components/Attendance/AttendanceManagement';
import SalaryManagement from './components/Salary/SalaryManagement';
import Reports from './components/Reports/Reports';
import ControlPanel from './components/ControlPanel/ControlPanel';
import DepartmentManagement from './components/Employees/DepartmentManagement';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import { Users, Calendar, Clock, CreditCard, FileText, Settings, Building2 } from 'lucide-react';

type Page = 'dashboard' | 'employees' | 'departments' | 'leave' | 'attendance' | 'salary' | 'reports' | 'control';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Users, adminOnly: false },
  { id: 'employees', label: 'Employees', icon: Users, adminOnly: false },
  { id: 'departments', label: 'Departments', icon: Building2, adminOnly: true },
  { id: 'leave', label: 'Leave Management', icon: Calendar, adminOnly: false },
  { id: 'attendance', label: 'Attendance', icon: Clock, adminOnly: false },
  { id: 'salary', label: 'Salary', icon: CreditCard, adminOnly: false },
  { id: 'reports', label: 'Reports', icon: FileText, adminOnly: true },
  { id: 'control', label: 'Control Panel', icon: Settings, adminOnly: true },
];

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return <EmployeeManagement />;
      case 'departments':
        return <DepartmentManagement />;
      case 'leave':
        return <LeaveManagement />;
      case 'attendance':
        return <AttendanceManagement />;
      case 'salary':
        return <SalaryManagement />;
      case 'reports':
        return <Reports />;
      case 'control':
        return <ControlPanel />;
      default:
        return <Dashboard />;
    }
  };

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        isOpen={sidebarOpen}
        menuItems={menuItems}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        userRole={user.role}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          user={user}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </NotificationProvider>
  );
}

export default App;