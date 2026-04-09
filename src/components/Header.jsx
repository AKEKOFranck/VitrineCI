import '../styles/Header.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';

import { MdOutlineMenu } from "react-icons/md";
import { TbMenuOrder } from "react-icons/tb";

 export default function Header() {
      const [isopen, setIsopen] = useState(false);
     const toggleMenu = () => {
        setIsopen(!isopen)
    };
    return(
        <header>
            <button className='nav_bt' onClick={toggleMenu}>
                {isopen ? <TbMenuOrder className='nav_ico' /> : <MdOutlineMenu className='nav_ico' />}
            </button>
          <nav className={isopen ? 'open' : ''}>
              <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>Accueil</p>
            </Link>

             <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>Comsétique</p>
            </Link>

             <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>Coiffure</p>
            </Link>

             <Link to="/" className='nav_link'> 
            
             <p className='nav_text'>Accessoire</p>
            </Link>

             <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>Bien-être</p>
            </Link>

            <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>Mode</p>
            </Link>

             <Link to="/" className='nav_link'> 
           
             <p className='nav_text'>High-tech</p>
            </Link>

           

            <Link to="/" className='nav_link'> 
            
            <p className='nav_text'> Infos </p>
            </Link>
          </nav>
        </header>
    )
 }