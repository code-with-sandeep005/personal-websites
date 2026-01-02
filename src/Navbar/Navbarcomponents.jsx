import React from 'react'
import logo from '../assets/logo.png'

const Navbarcomponents = () => {
    const Navbarcomponents = 'max-w-280 mx-auto bg-amber-500/15 border-2 border-amber-200 flex justify-between items-center gap-x-20 rounded-4xl px-8 shadow-lg shadow-amber-500/15'
    return (
        <div className={Navbarcomponents}>
            <Navlogo />
            <Navmenu />
        </div>
    )
}

export default Navbarcomponents;

const Navlogo = () => {
    return (
        <>
            <div className='w-full max-w-1/4'>
                <a href="#">
                    <img src={logo} className='w-54' alt="The site logo has been loadad" />
                </a>
            </div>
        </>
    )
}

const Navmenu = () => {
    const textStyle = "px-3 text-amber-400 font-medium";
    const underlineHover =
        "relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-amber-400 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 hover:after:scale-x-100";
    return (
        <>
        <ul className='flex justify-end w-full max-w-3/4'>
            <li className={textStyle}><a href="#" className={underlineHover}>HOME</a></li>
            <li className={textStyle}><a href="#" className={underlineHover}>ABOUT</a></li>
            <li className={textStyle}><a href="#" className={underlineHover}>SERVICE</a></li>
            <li className={textStyle}><a href="#" className={underlineHover}>HELP</a></li>
            <li className={textStyle}><a href="#" className={underlineHover}>CONTACT</a></li>
        </ul>
        </>
    )
}
