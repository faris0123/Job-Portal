import {BrowserRouter,Routes,Route} from  'react-router-dom'
import Home from './pages/Home'
import BrowseJobs from './pages/BrowseJobs'
import Companies from './pages/Companies'
import EmployerDashboard from './pages/EmployerDashboard'
import JobDetail from './pages/JobDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import SeekerDashboard from './pages/SeekerDashboard'
import Navbar from './components/navbar'
import PostJob from './pages/PostJobs'
import JobAlert from './pages/Jobalert'
import AddCompany from './pages/AddCompany'
import EditJob from './pages/EditJob'

function App(){
  return(
    <BrowserRouter>
        
          <Navbar/>
        

      <Routes>

        <Route path='/'  element={<Home/>} />
        <Route path='/jobs'  element={<BrowseJobs/>} />
        <Route path='/companies'  element={<Companies/>} />
        <Route path='/dashboard/employer'  element={<EmployerDashboard/>} />
        <Route path='/jobs/:id'  element={<JobDetail/>} />
        <Route path='/login'  element={<Login/>} />
        <Route path='/register'  element={<Register/>} />
        <Route path='/dashboard/seeker'  element={<SeekerDashboard/>} />
        <Route path='/post-job'  element={<PostJob/>} />
        <Route path="/jobalert" element={<JobAlert />} />
        <Route path='/add-company' element={<AddCompany/>} />
        <Route path='/edit-job/:id' element={<EditJob/>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App