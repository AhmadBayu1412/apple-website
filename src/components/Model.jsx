import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useState } from 'react'
import {yellowImg} from '../utils'

const Model = () => {
  const [size, setSize] = useState('small')
  const [model, setModel] = useState({
    title: 'iPhone 15 Pro in Natural Titanium', 
    color: ['#8F8A81', '#FFE7B9', '#6F6C64'],
    img: yellowImg,
  })


  return (
    <section className='common-padding'>
     <div className="sreen-max-width">
      <h1 id='heading' className='section-heading'>
        Take a closer look. 
      </h1> 
     </div>

     <div className="flex flex-col items-center mt-5">
      <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">

          <ModelView 
            index = {1}
            groupRef= {small}         
            gsapType= "view1"
            controlRef={cameraControlSmall} 
            item= {model} 
            size = {size}
         />  
         
         <ModelView 
            index = {2}
            groupRef= {2}         
            gsapType= "view1"
            controlRef={cameraControlLarge} 
            item= {model} 
            size = {size}
         />
         
      </div>  
      </div> 
    </section>
  )
}

export default Model
