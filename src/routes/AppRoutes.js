import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AddLayout from '../componant/AddLayout'
import DashboardScreen from '../componant/DashboardScreen'
import SettingsScreen from '../componant/SettingScreen'
import CoursesScreen from '../componant/CourseScreen'
import StudentsScreen from '../componant/StudentScreen'
// import Demo1screen from '../componant/demo1screen'
// import Demo2screen from '../componant/Demo2screen'
// import Profile from '../componant/Profile'
// import Profile2 from '../componant/Profile2'
// import Carousal from '../componant/Carousal'

export default function AppRoutes() {
  return (
    <>
    <Routes>
      <Route path="/" element={<AddLayout/>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardScreen />} />
        <Route path="students" element={<StudentsScreen/>} />
        <Route path="courses" element={<CoursesScreen />} />
        <Route path="settings" element={<SettingsScreen />} />
        {/* <Route path='demo1screen' element={<Demo1screen/>}/> */}
        {/* <Route path='demo2screen' element={<Demo2screen/>}/> */}
        {/* <Route path='profile' element={<Profile/>}/> */}
        {/* <Route path='profile2' element={<Profile2/>}/> */}
        {/* <Route path='carousal' element={<Carousal/>}/> */}


        {/* <Route path="demo" element={<DemoScreen />} /> */}

      </Route>
      {/* Catch all route - redirect to dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
    </>
  )
}
