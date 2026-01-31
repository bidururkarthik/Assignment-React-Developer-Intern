import { useState } from 'react';
import { LayoutDashboard, CheckSquare, FormInput, Activity, Timer, Search } from 'lucide-react';
import TodoApp from './components/Task1_Todo/TodoApp';
import FormApp from './components/Task2_Form/FormApp';
import ProgressBarApp from './components/Task3_ProgressBar/ProgressBarApp';
import TimerApp from './components/Task4_Timer/TimerApp';
import SearchApp from './components/Task5_Search/SearchApp';

function App() {
  const [activeTask, setActiveTask] = useState(1);

  const tasks = [
    { id: 1, name: 'Todo App', icon: CheckSquare, component: <TodoApp /> },
    { id: 2, name: 'Form Handling', icon: FormInput, component: <FormApp /> },
    { id: 3, name: 'Progress Bar', icon: Activity, component: <ProgressBarApp /> },
    { id: 4, name: 'Countdown Timer', icon: Timer, component: <TimerApp /> },
    { id: 5, name: 'Live Search', icon: Search, component: <SearchApp /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-slate-800/80 backdrop-blur-lg border-b border-slate-700 shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
              <LayoutDashboard size={22} className="text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight hidden sm:block">Dev Assessment</h1>
            <h1 className="text-lg font-bold tracking-tight sm:hidden">Dev</h1>
          </div>

          {/* Navigation Items */}
          <nav className="flex items-center gap-1 md:gap-2 bg-slate-700/50 p-1.5 rounded-xl overflow-x-auto max-w-[calc(100vw-140px)] scrollbar-hide">
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => setActiveTask(task.id)}
                className={`
                    whitespace-nowrap flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium
                    ${activeTask === task.id
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-600/50'
                  }
                `}
                title={task.name}
              >
                <task.icon size={18} />
                <span className="hidden md:inline">{task.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8">
        <div className="mb-6 md:mb-8 flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {tasks.find(t => t.id === activeTask)?.name}
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-lg">
            Interactive implementation for Task #{activeTask}. Explore the functionality below.
          </p>
        </div>

        <div className="bg-slate-800/30 backdrop-blur-xl rounded-3xl p-4 md:p-8 border border-slate-700/50 shadow-xl min-h-[500px] relative overflow-hidden">
          {/* Decorative gradient blob */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-0">
            {tasks.find(t => t.id === activeTask)?.component}
          </div>
        </div>

        <footer className="mt-8 text-center text-slate-500 text-xs pb-4">
          <p>Built with React + Tailwind • Assessment Submission</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
