import { Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useAuth();

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 bg-accent/50 hover:bg-accent rounded-xl transition-all relative overflow-hidden group border border-border"
        >
            <motion.div
                initial={false}
                animate={{ y: theme === 'dark' ? 0 : 40, opacity: theme === 'dark' ? 1 : 0 }}
                className="text-primary"
            >
                <Moon size={20} />
            </motion.div>
            <motion.div
                initial={false}
                animate={{ y: theme === 'light' ? 0 : -40, opacity: theme === 'light' ? 1 : 0 }}
                className="absolute inset-0 flex items-center justify-center text-warning"
            >
                <Sun size={20} />
            </motion.div>
        </button>
    );
};

export default ThemeToggle;
