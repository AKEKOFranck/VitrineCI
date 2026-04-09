import '../styles/Footer.css';
import { FaPhone } from "react-icons/fa";
import { RiTiktokLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import logo from '../assets/LogoBG.png';
import logoMaucode from '../assets/logoMaucode.png';
 export default function Footer() {

const socialsData = [
         {
            id: 2,
            ico: <FaPhone className='footer_ico' />,
            name: 'Contact',
            url: ''
        },
         {
            id: 4,
            ico: <RiTiktokLine className='footer_ico' />,
            name: 'Tiktok',
            url: ''
        },
         {
            id: 5,
            ico: <FaInstagram className='footer_ico' />,
            name: 'Instagram',
            url: ''
        },
    ];
    
    return(
        <footer>
            <img src={logo} alt="Logo" className='footer_logo'/>

                {socialsData.map((item) => (
                <a href={item.url} key={item.id} className='footer_link'>
                    {item.ico}
                    <span>{item.name}</span>
                </a>
            ))}

            <img src={logoMaucode} alt="Logo Maucode" className='footer_logo'/>
        </footer>
    )
 }