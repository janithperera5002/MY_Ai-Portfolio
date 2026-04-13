import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { 
  BarChart3, 
  Bot, 
  ChevronLeft, 
  FolderGit2, 
  LayoutDashboard, 
  LogOut, 
  Settings, 
  TrendingUp, 
  Users 
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Mock Data
  const visitorData = [
    { name: "Mon", visitors: 400 },
    { name: "Tue", visitors: 600 },
    { name: "Wed", visitors: 550 },
    { name: "Thu", visitors: 800 },
    { name: "Fri", visitors: 700 },
    { name: "Sat", visitors: 950 },
    { name: "Sun", visitors: 1100 },
  ];

  const projectData = [
    { name: "Neural Vision", views: 4000 },
    { name: "OmniDash", views: 3000 },
    { name: "Serverless", views: 2000 },
    { name: "GenAI Chat", views: 2780 },
  ];

  const engagementData = [
    { name: "Desktop", value: 60 },
    { name: "Mobile", value: 35 },
    { name: "Tablet", value: 5 },
  ];
  const COLORS = ["#00C49F", "#FFBB28", "#FF8042"];

  const metrics = [
    { title: "Total Visitors", value: "12,345", change: "+14%", icon: Users, color: "text-cyan-400" },
    { title: "Project Views", value: "45,678", change: "+22%", icon: FolderGit2, color: "text-violet-400" },
    { title: "AI Chat Uses", value: "3,402", change: "+5%", icon: Bot, color: "text-blue-400" },
    { title: "Engagement Rate", value: "68%", change: "+2%", icon: TrendingUp, color: "text-green-400" },
  ];

  const navItems = [
    { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
    { id: "visitors", name: "Visitors", icon: Users },
    { id: "projects", name: "Projects", icon: FolderGit2 },
    { id: "settings", name: "Settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#050812] overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 80 }}
        className="h-full bg-[#0a0f1a] border-r border-white/10 flex flex-col relative z-20 shrink-0 transition-all duration-300"
      >
        <div className="p-6 flex items-center justify-between border-b border-white/10 h-[80px]">
          <Link to="/" className={`flex items-center gap-3 overflow-hidden ${!sidebarOpen && "hidden"}`}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center">
              <span className="font-bold text-[#0a0f1a] text-sm">AI</span>
            </div>
            <span className="font-bold text-lg text-white whitespace-nowrap">Admin Panel</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors absolute -right-4 top-6 border border-white/10"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${!sidebarOpen && "rotate-180"}`} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.1)]"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="font-medium whitespace-nowrap">{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-red-400 transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="font-medium whitespace-nowrap">Exit Admin</span>}
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto bg-[#050812] relative">
        {/* Background Effects */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-600/5 blur-[120px] mix-blend-screen pointer-events-none" />

        <div className="p-8 lg:p-12 relative z-10 max-w-7xl mx-auto">
          <header className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Analytics Overview</h1>
              <p className="text-slate-400 text-sm">Track your portfolio's performance and AI engagement.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Live
              </div>
            </div>
          </header>

          {/* Metrics Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0a0f1a]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hover:border-white/20 transition-all shadow-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 ${metric.color}`}>
                    <metric.icon className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md">
                    {metric.change}
                  </span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">{metric.title}</h3>
                <p className="text-3xl font-bold text-white">{metric.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts Area */}
          <div className="grid lg:grid-cols-3 gap-6 mb-10">
            {/* Main Line Chart */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 bg-[#0a0f1a]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-cyan-400" /> Visitor Traffic
              </h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={visitorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
                    <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0f1a', borderColor: '#ffffff20', borderRadius: '12px' }}
                      itemStyle={{ color: '#22d3ee' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="visitors" 
                      stroke="#22d3ee" 
                      strokeWidth={3}
                      dot={{ fill: '#0a0f1a', stroke: '#22d3ee', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: '#22d3ee' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Pie Chart */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-[#0a0f1a]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg flex flex-col"
            >
              <h3 className="text-lg font-bold text-white mb-6">Device Engagement</h3>
              <div className="flex-1 min-h-[250px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={engagementData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {engagementData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0a0f1a', borderColor: '#ffffff20', borderRadius: '12px' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Bar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="lg:col-span-3 bg-[#0a0f1a]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-lg font-bold text-white mb-6">Popular Projects</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={projectData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
                    <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{ fill: '#ffffff05' }}
                      contentStyle={{ backgroundColor: '#0a0f1a', borderColor: '#ffffff20', borderRadius: '12px' }}
                      itemStyle={{ color: '#8b5cf6' }}
                    />
                    <Bar dataKey="views" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
