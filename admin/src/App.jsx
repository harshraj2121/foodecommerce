import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Add from './pages/Add';
import Orders from './pages/Orders';
import List from './pages/List';
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const backendUrl = "http://localhost:3000/"
  return (
    <div className='h-screen w-full overflow-hidden'>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className='w-full h-full flex'>
        <Sidebar />
        <div className='overflow-auto w-[85%]'>
          <Routes>
          <Route path='/add' element={<Add url={backendUrl} />}/>
          <Route path='/list' element={<List url={backendUrl} />}/>
          <Route path='/orders' element={<Orders url={backendUrl} />}/>
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App