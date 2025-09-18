import React, { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'


const Dashboard = lazy(() => import('../pages/Dashboard'))


export default function AppRoutes(){
return (
<Routes>
 <Route path="/" element={<Dashboard />} />
</Routes>
)
}