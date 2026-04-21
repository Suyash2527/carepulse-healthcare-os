import { useEffect, useState } from 'react';
import { fetchPatients, fetchDoctors, fetchAppointments } from '../services/api';
import { motion } from 'framer-motion';
import { 
  Users, 
  UserRound, 
  CalendarDays, 
  Activity, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  CreditCard,
  BedDouble
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';

const data = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 30 },
  { name: 'Wed', value: 65 },
  { name: 'Thu', value: 45 },
  { name: 'Fri', value: 90 },
  { name: 'Sat', value: 60 },
  { name: 'Sun', value: 85 },
];

const Dashboard = () => {
    const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 });

    useEffect(() => {
        const getStats = async () => {
            try {
                const patients = await fetchPatients();
                const doctors = await fetchDoctors();
                const appointments = await fetchAppointments();
                setStats({
                    patients: patients.data.length,
                    doctors: doctors.data.length,
                    appointments: appointments.data.length
                });
            } catch (err) {
                console.error(err);
            }
        };
        getStats();
    }, []);

    const metrics = [
        { name: 'Total Patients', value: stats.patients, icon: Users, color: '#2563EB', trend: '+12.5%' },
        { name: 'Active Doctors', value: stats.doctors, icon: UserRound, color: '#14B8A6', trend: 'Stable' },
        { name: 'Appointments', value: stats.appointments, icon: CalendarDays, color: '#F59E0B', trend: '-2.4%' },
        { name: 'Bed Occupancy', value: '84%', icon: BedDouble, color: '#EF4444', trend: '+5%' },
    ];

    return (
        <div className="space-y-8 pb-10">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted-foreground font-medium mt-1">Hospital metrics and patient flow analytics.</p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-card border px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-bold">
                        <Clock size={16} className="text-primary" />
                        <span>Live Feed</span>
                    </div>
                    <button className="bg-primary text-white px-5 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2">
                        Generate Report <ArrowUpRight size={16} />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((m, i) => (
                    <motion.div
                        key={m.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card-glass p-6 rounded-3xl"
                    >
                        <div className="flex items-start justify-between">
                            <div className="p-3 rounded-2xl" style={{ backgroundColor: `${m.color}15`, color: m.color }}>
                                <m.icon size={24} strokeWidth={2.5} />
                            </div>
                            <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${m.trend.startsWith('+') ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'}`}>
                                {m.trend}
                            </span>
                        </div>
                        <div className="mt-4">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{m.name}</p>
                            <h3 className="text-3xl font-black mt-1">{m.value}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 card-glass p-8 rounded-[2rem]">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold">Patient Inflow</h3>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mt-1">Weekly Trends</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-primary" /> <span className="text-[10px] font-bold text-muted-foreground">In-Patients</span></div>
                          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-secondary" /> <span className="text-[10px] font-bold text-muted-foreground">Out-Patients</span></div>
                        </div>
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                                <Tooltip 
                                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))', fontSize: '12px', fontWeight: 'bold' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card-glass p-8 rounded-[2rem]">
                    <h3 className="text-xl font-bold mb-8">Appointment Distribution</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                      { name: 'Cardiology', value: 40 },
                                      { name: 'Neurology', value: 30 },
                                      { name: 'Orthopedic', value: 20 },
                                      { name: 'General', value: 10 },
                                    ]}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {[ '#2563EB', '#14B8A6', '#F59E0B', '#EF4444' ].map((color, index) => (
                                        <Cell key={`cell-${index}`} fill={color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 space-y-3">
                        {[
                          { name: 'Cardiology', color: '#2563EB' },
                          { name: 'Neurology', color: '#14B8A6' },
                          { name: 'Orthopedic', color: '#F59E0B' },
                          { name: 'General', color: '#EF4444' }
                        ].map(item => (
                          <div key={item.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-xs font-bold text-muted-foreground">{item.name}</span>
                            </div>
                            <span className="text-xs font-black">25%</span>
                          </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 card-glass p-8 rounded-[2rem]">
                <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
                <div className="space-y-6">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
                        <Activity size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">New appointment confirmed</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase mt-0.5">2 minutes ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-2 card-glass p-8 rounded-[2rem]">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold">Revenue Dynamics</h3>
                  <button className="text-xs font-bold text-primary underline underline-offset-4 tracking-wider uppercase">Analytics Hub</button>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563EB' : '#14B8A6'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
        </div>
    );
};

export default Dashboard;
