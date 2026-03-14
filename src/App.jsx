
import { BrowserRouter, Route, Routes } from 'react-router'

import HomeTwo from './views/Home2'
import DentNavbar from './components/navbars/dentnavbar'
import Services from './components/HomeComponents/Services'
import NewPatients from './components/HomeComponents/NewPatients'
import BookAppointment from './components/HomeComponents/BookApointment'
import About from './components/HomeComponents/AboutUs'
import Footer from './components/HomeComponents/footer'









function App() {
  

  return (

     
  <BrowserRouter>
   <DentNavbar/>  
    <Routes> {/* <-- Aquí inicia la definición de tus rutas */}
      <Route path="/" element={<HomeTwo />} />
      <Route path="/services" element={<Services />} />
      <Route path="/new-patients" element={<NewPatients />} />
      <Route path="/book-appointment" element={<BookAppointment />} />
      <Route path="/about" element={<About />} />
  {/* <Route path="/" element={<HomeTwo />} /> */}
        {/* <Route path="/" element={<HomeTwo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUpForm />} /> */}

      </Routes> 
      <Footer/> {/* <-- Aquí termina */}
      </BrowserRouter>
    


  )
}

export default App
