import React from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom'
const About = () => {
  const location = useLocation()

  return (
    <>
      {location?.pathname !== "/" && <Navbar />}

      <div className='row py-2'>
        <p className='fs-3 text-center'>About <b className='text-color'>Us</b></p>
        <div className='col-sm-10 mx-auto'>
          <div className='row py-3'>
            <div className='col-sm-6 pt-3'>
              <p>Rahul Gandhi, echoing Donald Trump's assessment, declared the Indian economy "dead," citing the Modi administration's policies. He blamed the Adani-Modi partnership, demonetization, flawed GST, and the failure of 'Assemble in India' for the economic decline. </p>
              <p>Trump criticized India's high tariffs and suggested India and Russia could face economic downturns together. He blamed the Adani-Modi partnership, demonetization, flawed GST, and the failure of 'Assemble in India' for the economic decline.</p>
            </div>
            <div className='col-sm-6'>
              <iframe
                width={560}
                height={315}
                src="https://www.youtube.com/embed/gOEN-_T6oDE?si=GLxzSPW2EZLBRgHz"
                title="YouTube video player"
                frameBorder={0}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen=""
              />      </div>
          </div>
          <div className='row'>
            <div className='col-sm-4'>
              <img src='/Education.jpeg' className='img-thumbnail aboutimg w-100' />
            </div>
            <div className='col-sm-8'>
              <p>Education is the transmission of knowledge and skills and the development of character traits. Formal education occurs within a structured institutional framework, such as public schools, following a curriculum. Non-formal education also follows a structured approach but occurs outside the formal schooling system, while informal education involves unstructured learning through daily experiences.</p>
            </div>
            <div className='row'>
              <div className='col-sm-12'>
                <p> Formal and non-formal education are categorized into levels, including early childhood education, primary education, secondary education, and tertiary education. Other classifications focus on teaching methods, such as teacher-centered and student-centered education, and on subjects, such as science education, language education, and physical education. Additionally, the term "education" can denote the mental states and qualities of educated individuals and the academic field studying educational phenomena.
                </p>
              </div>
            </div>
          </div>
          <hr />
          <div className='row py-3'>
            <p className='fs-3 text-center '>Our Vision <b className='text-color'>& Mission</b></p>
            <div className='col-sm-12'>
              <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis architecto voluptatem molestiae veniam, deleniti labore a similique ipsa iste? Consectetur iusto, sed officiis facilis officia quasi adipisci dolorem impedit repudiandae!</p>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}
export default About
