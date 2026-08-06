import Image from 'next/image'
import React from 'react'
import arrowDown from '../../../public/images/arrow-down.svg';

function Button({text, className, id}) {
  return (
    <a className={`${className ?? ''} cta-wrapper`}
        onClick={(e) => {
            e.preventDefault();
            const target = document.getElementById('counter');

            if(target && id){
                const offset = window.innerHeight * 0.15;

                const top = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({ top})
            }
        }}
    >
        <div className='cta-button group'>
            <div className='bg-circle'/>
            <p className='text'>{text}</p>
            <div className='arrow-wrapper'>
                <Image
                    src={arrowDown}
                    alt='arrow'
                />
            </div>
        </div>
    </a>
  )
}

export default Button
