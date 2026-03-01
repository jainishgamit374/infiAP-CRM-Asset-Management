import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../App';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Building2, 
  Package, 
  FileBarChart, 
  Settings,
  Menu,
  X
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/leads', icon: Users, label: 'Leads' },
  { path: '/clients', icon: Building2, label: 'Clients' },
  { path: '/assets', icon: Package, label: 'Assets' },
  { path: '/reports', icon: FileBarChart, label: 'Reports' },
];

const adminItems = [
  { path: '/users', icon: Settings, label: 'Users' },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useContext(AuthContext);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-primary text-white z-30 transition-all duration-300 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-primary-light">
          <div className={`flex items-center gap-3 ${!isOpen && 'justify-center w-full'}`}>
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-bold text-lg">
              i
            </div>
            {isOpen && (
              <span className="font-semibold text-lg">infiAP</span>
            )}
          </div>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="py-4">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-secondary text-white' 
                        : 'text-gray-300 hover:bg-primary-light hover:text-white'
                    } ${!isOpen && 'justify-center'}`
                  }
                >
                  <item.icon size={20} />
                  {isOpen && <span>{item.label}</span>}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Admin Menu */}
          {user?.role === 'admin' && (
            <>
              <div className={`my-4 mx-3 border-t border-primary-light ${!isOpen && 'border-0'}`} />
              <ul className="space-y-1 px-3">
                {adminItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                          isActive 
                            ? 'bg-secondary text-white' 
                            : 'text-gray-300 hover:bg-primary-light hover:text-white'
                        } ${!isOpen && 'justify-center'}`
                      }
                    >
                      <item.icon size={20} />
                      {isOpen && <span>{item.label}</span>}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </>
          )}
        </nav>

        {/* Toggle Button (Desktop) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-secondary rounded-full items-center justify-center shadow-lg"
        >
          {isOpen ? <X size={14} /> : <Menu size={14} />}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
