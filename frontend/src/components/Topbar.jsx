import { Search, Bell, Settings, User as UserIcon, LogOut, LayoutGrid, Users, HeartPulse, CalendarDays, ReceiptText, Pill, FlaskConical, Box, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { motion } from 'framer-motion';

const Topbar = () => {
    const { user } = useAuth();

    return (
        <header className="h-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 fixed top-0 right-0 left-0 z-40 px-8 flex items-center justify-between transition-all duration-300">
            <div className="flex items-center gap-4 lg:ml-64">
                <div className="relative group hidden md:block">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                        type="text" 
                        placeholder="Global Search (Ctrl + K)" 
                        className="w-[400px] bg-muted/50 border border-input rounded-xl py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <ThemeToggle />
                
                <div className="relative cursor-pointer hover:bg-accent p-2.5 rounded-xl transition-colors">
                    <Bell size={20} className="text-muted-foreground" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-background"></span>
                </div>

                <div className="h-8 w-px bg-border mx-2" />

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold leading-none">{user?.name}</p>
                        <p className="text-[10px] text-primary font-bold uppercase tracking-wider mt-1.5">{user?.role}</p>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary font-bold shadow-sm">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
