import './App.css'
import Footer from './components/Footer'
import FQSection from './components/FQSection'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'

function App() {
  return (
    <>
      <div>
        <Navbar/>
        <Hero/>
        <Services/>
        <FQSection/>
        <Footer/>
      </div>
          </>
  )
}

export default App
