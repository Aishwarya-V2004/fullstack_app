import './App.css'
import HeaderComponent from './component/headercomponent'
import ListEmployeeComponent from './component/listemployeecomponent'
import FooterComponent from './component/footercomponent'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EmployeeComponent from './component/EmployeeComponent'

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />

        <Routes>
          {/* http://localhost:5173/ */}
          <Route path='/' element={<ListEmployeeComponent />} />

          {/* http://localhost:5173/employees */}
          <Route path='/employees' element={<ListEmployeeComponent />} />

          {/* http://localhost:5173/add-employee */}
          <Route path='/add-employee' element={<EmployeeComponent />} />

          {/* http://localhost:5173/update-employee/1 */}
          <Route path='/update-employee/:id' element={<EmployeeComponent />} />
        </Routes>

        <FooterComponent />
      </BrowserRouter>
    </>
  )
}

export default App
