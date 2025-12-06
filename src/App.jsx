import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import DashboardAdmin from './pages/DashboardAdmin';
import MemberList from './pages/MemberList';
import CourseCalendar from './pages/CourseCalendar';
import EventManagement from './pages/EventManagement';
import CoachDashboard from './pages/CoachDashboard';
import CoachCourses from './pages/CoachCourses';
import NotFound from './pages/NotFound';
import Login from './pages/Login';

const App = () => {
  const [role, setRole] = useState('admin'); // 'admin' or 'coach'

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login setRole={setRole} />} />
        <Route element={<AppLayout role={role} setRole={setRole} />}>
          {role === 'admin' ? (
            <>
              <Route path='/' element={<Navigate to='/admin/dashboard' />} />
              <Route path='/admin/dashboard' element={<DashboardAdmin />} />
              <Route path='/admin/members' element={<MemberList />} />
              <Route path='/admin/schedule' element={<CourseCalendar />} />
              <Route path='/admin/events' element={<EventManagement />} />
              <Route path='/admin/coaches' element={<div>Gestion des coachs</div>} />
            </>
          ) : (
            <>
              <Route path='/' element={<Navigate to='/coach/dashboard' />} />
              <Route path='/coach/dashboard' element={<CoachDashboard />} />
              <Route path='/coach/courses' element={<CoachCourses />} />
              <Route path='/coach/members' element={<MemberList />} />
            </>
          )}
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
