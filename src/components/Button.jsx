import React from 'react' 

const Button = ({text, className}) => {
  return (
    <a className={`${className ?? ''} cta-wrapper`}> {/* if classname exists, else none*/}
      <div className='cta-button group select-none'>
        <div className='bg-circle'/>
        <p className='text'>{text}</p>
        <div className='arrow-wrapper'>
          <img src='/images/arrow-down.svg' alt='arrow'/>
        </div>
      </div>
    </a>
  )
}

export default Button