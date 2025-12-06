import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, Users, Calendar, Trophy, Menu, X, Dumbbell, UserCheck } from 'lucide-react';

const adminNavLinks = [
  { icon: Home, text: 'Dashboard', path: '/admin/dashboard' },
  { icon: Users, text: 'Membres', path: '/admin/members' },
  { icon: UserCheck, text: 'Coachs', path: '/admin/coaches' },
  { icon: Calendar, text: 'Cours/Planning', path: '/admin/schedule' },
  { icon: Trophy, text: 'Événements', path: '/admin/events' },
];

const coachNavLinks = [
  { icon: Calendar, text: 'Mon Planning', path: '/coach/dashboard' },
  { icon: Dumbbell, text: 'Mes Cours', path: '/coach/courses' },
  { icon: Users, text: 'Liste des Membres', path: '/coach/members' },
];

const Sidebar = ({ role, isOpen }) => {
  const navLinks = role === 'admin' ? adminNavLinks : coachNavLinks;
  return (
    <aside className={`bg-gray-800 text-white w-64 min-h-screen p-4 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-300 ease-in-out md:relative md:w-64 flex-shrink-0`}>
      <h2 className='text-2xl font-bold mb-8'>GymPro</h2>
      <nav>
        <ul>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink to={link.path} className={({ isActive }) => `flex items-center p-3 my-1 rounded-lg transition-colors ${isActive ? 'bg-blue-600' : 'hover:bg-gray-700'}`}>
                <link.icon className='mr-3' />
                {link.text}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

const AppLayout = ({ role, setRole }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className='flex bg-gray-100 dark:bg-gray-900 min-h-screen'>
      <Sidebar role={role} isOpen={isSidebarOpen} />
      <div className='flex-1 flex flex-col'>
        <header className='bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center md:hidden'>
          <h1 className='text-xl font-bold text-gray-900 dark:text-white'>GymPro</h1>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <X className='text-gray-900 dark:text-white'/> : <Menu className='text-gray-900 dark:text-white' />}
          </button>
        </header>
         <header className='bg-white dark:bg-gray-800 shadow-md p-4 hidden md:flex justify-end items-center'>
          <div className='flex items-center gap-4'>
            <span className='text-gray-900 dark:text-white'>Role: {role}</span>
             <select onChange={(e) => setRole(e.target.value)} value={role} className='bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded'>
                <option value="admin">Admin</option>
                <option value="coach">Coach</option>
            </select>
          </div>
        </header>
        <main className='flex-1 p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
