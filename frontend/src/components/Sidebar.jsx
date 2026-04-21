import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutGrid, 
  Users, 
  UserRound, 
  CalendarDays, 
  ReceiptText, 
  Pill, 
  FlaskConical, 
  Box, 
  Settings, 
  LogOut,
  Stethoscope
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const menuItems = [
        { path: '/', name: 'Overview', icon: LayoutGrid, roles: ['Admin', 'Doctor', 'Patient', 'Nurse', 'Receptionist'] },
        { path: '/patients', name: 'Patients', icon: Users, roles: ['Admin', 'Doctor', 'Nurse', 'Receptionist'] },
        { path: '/doctors', name: 'Doctors', icon: UserRound, roles: ['Admin', 'Receptionist'] },
        { path: '/appointments', name: 'Appointments', icon: CalendarDays, roles: ['Admin', 'Doctor', 'Patient', 'Nurse', 'Receptionist'] },
        { path: '/billing', name: 'Billing & Payments', icon: ReceiptText, roles: ['Admin', 'Receptionist'] },
        { path: '/pharmacy', name: 'Pharmacy', icon: Pill, roles: ['Admin', 'Doctor', 'Nurse', 'Receptionist'] },
        { path: '/lab', name: 'Lab Reports', icon: FlaskConical, roles: ['Admin', 'Doctor', 'Nurse', 'Receptionist'] },
        { path: '/inventory', name: 'Inventory', icon: Box, roles: ['Admin', 'Nurse'] },
    ];

    const filteredMenu = menuItems.filter(item => item.roles.includes(user?.role));

    return (
        <aside className="w-64 border-r bg-card h-screen fixed left-0 top-0 z-50 flex flex-col transition-all duration-300">
            <div className="p-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                        <Stethoscope size={22} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tight leading-none uppercase">CarePulse</h1>
                        <span className="text-[10px] text-muted-foreground font-bold tracking-[2px] uppercase">Healthcare OS</span>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {filteredMenu.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <item.icon size={20} className={isActive ? 'text-primary' : 'text-muted-foreground'} />
                            <span className="text-sm font-semibold">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t space-y-1">
                <Link to="/settings" className="nav-item">
                    <Settings size={20} />
                    <span className="text-sm font-semibold">Settings</span>
                </Link>
                <button 
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-destructive hover:bg-destructive/5 font-semibold"
                >
                    <LogOut size={20} />
                    <span className="text-sm">Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
