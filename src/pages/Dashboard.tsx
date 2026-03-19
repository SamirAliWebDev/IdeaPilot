import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Sparkles, FileCheck, BarChart3, Settings, LogOut, Menu, X, FileText } from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarLinks = [
    { path: '/dashboard/validate', icon: FileCheck, label: 'Validate Ideas' },
    { path: '/dashboard/saved-reports', icon: FileText, label: 'Saved Reports' },
    { path: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#222831] flex">
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#393e46] rounded-lg text-[#DFD0B8]"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar - Fixed on desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#393e46] border-r border-[#948979]/20 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-[#948979]/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#DFD0B8] rounded-lg flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-[#222831]" />
            </div>
            <span className="text-xl font-semibold text-[#DFD0B8]">IdeaPilot</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {sidebarLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-[#DFD0B8] text-[#222831]'
                    : 'text-[#948979] hover:bg-[#222831] hover:text-[#DFD0B8]'
                }`
              }
            >
              <link.icon className="h-5 w-5 flex-shrink-0" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-[#948979]/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-[#948979] hover:bg-[#222831] hover:text-[#DFD0B8] transition-all duration-200"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content - Scrolls independently */}
      <main className="flex-1 ml-0 lg:ml-64 h-screen overflow-y-auto pt-16 lg:pt-0">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
