import {BrowserRouter,Routes,Route} from "react-router"
// import ProtectedRoute from "./components/ProtectedRoute"
// import LoginForm from './components/LoginForm'
import Sidebar from "./components/Sidebar"
// import Header from './components/Header'
import Dashboard from "./components/Dashboard"
import Transactions from "./components/Transactions"
import Reports from "./components/Reports"
import Settings from "./components/Settings"
import NotFound from "./components/NotFound"
import Form from './components/Form'

const App=()=>{
  return (
    <BrowserRouter>
    <Routes>
      
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/tranasactions" element={<Transactions/>}/>
     <Route path="/reports" element={<Reports/>}/>
     <Route path="/settings" element={<Settings/>}/>
     <Route path="/form" element={<Form />} />
      <Route path="*" element={<NotFound/>}/>
     
    </Routes>
    </BrowserRouter>
   
  )
  
}
export default App