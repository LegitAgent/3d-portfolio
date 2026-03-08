import { words } from '../constants'
import Button from '../components/Button'
import HeroExperience from '../components/HeroModels/HeroExperience'

const Hero = () => {
  return (
    <section id='hero' className='relative overflow-hidden'>
      <div className='absolute top-0 left-0 z-10'>
        <img src='/images/bg.png' alt='background'/>
      </div>

      <div className='hero-layout'>
        {/*LEFT: hero content*/}
        <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
          <div className='flex flex-col gap-7'>
            <div className='hero-text'>
              <h1>Shaping
                <span className='slide'> {/*ensures slider behaves like text, don't break layout */}
                  <span className='wrapper'> {/*everything stacked vertically, this is the one that moves */}
                    {/*https://react.dev/learn/rendering-lists */}
                    {words.map((word) => ( 
                      <span key={word.text} className='flex items-center md:gap-3 gap-1 pb-2 select-none'>
                        <img src={word.imgPath} alt={word.text} className='xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50'/>
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>Into Real Projects</h1>
            </div>
            <p className='text-white-50 md:text-xl relative z-10 pointer-events-none max-w-[80vw] sm:max-w-[60vw] md:max-w-[40vw] lg:max-w-[35vw] xl:max-w-[30vw]'>
              Hi, I'm Martin.
              I like creating solutions to problems that probably only I have.
              That’s usually how I end up building systems, games, and experimental apps.
            </p>
            <Button className='md:w-80 md:h-16 w-60 h-12' text='My Work'/>
          </div>
        </header>
        {/*RIGHT: 3d model*/}
        <figure>
          <div className='hero-3d-layout'>
            <HeroExperience/>
          </div>
        </figure>
      </div>
    </section>
  )
}

export default Hero