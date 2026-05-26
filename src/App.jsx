import Hero from './components/Hero'
import Highlights from './components/Highlights'
import Model from './components/Model'
import Navbar from './components/Navbar'

const App = () => {

  return (
    <main className='bg-black'>
      <Navbar />
      <Hero />
      <Highlights />
      
      <Model />
      {/* <Features /> */}
      {/* <HowItWorks /> */}

      <footer />
    </main>
  )
}

export default App
