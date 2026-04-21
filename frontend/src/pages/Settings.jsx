import { User, Bell, Shield, Palette, Smartphone, Globe, Lock, Key } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Settings = () => {
    const { user, theme, toggleTheme } = useAuth();

    const sections = [
        { name: 'Profile Configuration', icon: User, desc: 'Manage your clinical identity and credentials.' },
        { name: 'Notification Matrix', icon: Bell, desc: 'Configure real-time alerts and activity feeds.' },
        { name: 'Security Governance', icon: Shield, desc: 'Update passwords and authorization keys.' },
        { name: 'System Preferences', icon: Palette, desc: 'Customize OS interface and regional settings.' },
    ];

    return (
        <div className="space-y-8 pb-10">
            <header>
                <h1 className="text-3xl font-black tracking-tight">System Preferences</h1>
                <p className="text-muted-foreground font-medium mt-1 uppercase tracking-[1px] text-[10px]">Core OS & Personnel Configuration</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-4">
                    {sections.map((s, i) => (
                        <motion.div
                            key={s.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 rounded-[2rem] border cursor-pointer transition-all ${i === 0 ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20' : 'bg-card border-border hover:border-primary/30'}`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${i === 0 ? 'bg-white/10' : 'bg-muted text-primary'}`}>
                                    <s.icon size={20} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold">{s.name}</h3>
                                    <p className={`text-[10px] mt-0.5 ${i === 0 ? 'text-blue-100' : 'text-muted-foreground font-medium'}`}>{s.desc}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div className="card-glass p-8 rounded-[2.5rem]">
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                            <User className="text-primary" size={20} /> Clinical Profile
                        </h3>
                        
                        <div className="space-y-8">
                            <div className="flex items-center gap-6 pb-8 border-b">
                                <div className="w-20 h-20 bg-primary/10 text-primary rounded-[2rem] flex items-center justify-center text-2xl font-black border border-primary/20">
                                    {user?.name?.charAt(0)}
                                </div>
                                <div>
                                    <button className="bg-primary text-white px-5 py-2 rounded-xl text-xs font-bold shadow-lg shadow-primary/20">Change Avatar</button>
                                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mt-3">Personnel Image Support JPG/PNG (Max 2MB)</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Legal Name</label>
                                    <input type="text" className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={user?.name} readOnly />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">System Role</label>
                                    <input type="text" className="w-full bg-muted/30 border border-input rounded-2xl py-3 px-5 text-sm font-semibold text-primary" value={user?.role} readOnly />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Email Access</label>
                                <input type="text" className="w-full bg-muted/50 border border-input rounded-2xl py-3 px-5 text-sm font-semibold" value={user?.email} readOnly />
                            </div>
                        </div>
                    </div>

                    <div className="card-glass p-8 rounded-[2.5rem]">
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                            <Palette className="text-primary" size={20} /> Interface Customization
                        </h3>
                        
                        <div className="flex items-center justify-between p-6 bg-muted/30 rounded-3xl border border-dashed">
                            <div>
                                <h4 className="text-sm font-bold">OS Visual Mode</h4>
                                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">Switch between Clinical Light and Dark modes</p>
                            </div>
                            <button 
                                onClick={toggleTheme}
                                className="bg-background border px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-accent transition-all"
                            >
                                Currently: {theme}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
