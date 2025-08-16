import './index.scss'
import {
    faNode,
    faBootstrap,
    faJsSquare,
    faReact,
    faSass,
    faAngular
} from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import AnimatedLetters from '../AnimatedLetters'
import { useEffect, useState } from 'react'
import Loader from 'react-loaders'

const Stack = () => {
    const [letterClass, setLetterClass] = useState('text-animate')
    useEffect(() => {
      setTimeout(() => {
        setLetterClass('text-animate-hover')
      }, 4000)
    }, [])
    return (
        <>
        <div className='container stack-page'>
        <div className="text-zone">
          <h1 className='page-title'>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={['T', 'e', 'c', 'h', ' ', 'S', 't', 'a', 'c', 'k']}
              idx={15}
            />
          </h1>
          <p>
            I am a MERN stack developer with experience in building full-stack web applications. I specialize in using TypeScript, Bootstrap, Tailwind CSS, and SASS to develop responsive, efficient, and user-friendly solutions.
          </p>
          <p>
            In addition to web development, I am also expanding my expertise into game development, currently learning C# to create interactive games.
          </p>
        </div>
        <div className="stage-cube-cont">
          <div className="cubespinner">
            <div className="face1">
              <FontAwesomeIcon icon={faNode} color="#3c873a" />
            </div>
            <div className="face2">
              <FontAwesomeIcon icon={faSass} color="#CC6699" />
            </div>  
            <div className="face3">
              <FontAwesomeIcon icon={faBootstrap} color="#553C7B" />
            </div>
            <div className="face4">
              <FontAwesomeIcon icon={faReact} color="#5ED4F4" />
            </div>
            <div className="face5">
              <FontAwesomeIcon icon={faJsSquare} color="#EFD81D" />
            </div>
            <div className="face6">
              <FontAwesomeIcon icon={faAngular} color="#DD0031" />
            </div>
          </div>
        </div>
        </div>
        <Loader type='semi-circle-spin' />
        </>
    )
}

export default Stack