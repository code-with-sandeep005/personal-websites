import React from 'react'
import  Navbarcomponents from './Navbarcomponents';

const Navbar = () => {
    const Navbar = 'h-[98vh] rounded-b-2xl w-full bg-amber-50';
  return (
    <>
    <header className={Navbar}>
        <nav className='pt-3 '>
            <div className="row">
                <div className="container mx-auto ">
                    <Navbarcomponents/>
                </div>                
            </div>            
        </nav>
    </header>
    </>
  )
}

export default Navbar;