import '../styles/Home.css';
import { Link } from 'react-router-dom';
import { TbCircleNumber1 } from "react-icons/tb";
import { TbCircleNumber2 } from "react-icons/tb";
import { TbCircleNumber3 } from "react-icons/tb";


 export default function Home() {
const notice_box = [
   {
      id:1,
      icon: <TbCircleNumber1  /> ,
      title: "Recherchez l’article qu’il vous faut" ,
   },
    {
      id:2,
      icon: <TbCircleNumber2 /> ,
      title: "Visitez une ou plusieurs boutiques" ,
   },
    {
      id:3,
      icon: <TbCircleNumber3 />,
      title: "Passez une ou plusieurs commandes" ,
   },
]


const category1 = [
   {
      id:1,
      title: "Cosmétique" ,
      url: "",
   },
   {
      id:2,
      title: "Coiffure" ,
      url: "",
   },
   {
      id:3,
      title: "Accessoire" ,
      url: "",
   },
]



const category2 = [
   {
      id:1,
      title: "Bien-être" ,
      url: "",
   },
   {
      id:2,
      title: "Mode" ,
      url: "",
   },
   {
      id:3,
      title: "High-tech" ,
      url: "",
   },
]
    return(
        <main>
          <section className='home_container' id='firstpage'>
            <h1 className='firstpage_title'> VitrineCI </h1>
            <h2 className='firstpage_subtitle'> Votre shopping commence ici </h2>
          </section>

            <section className='home_container' id='notice'>
            <h2 className='notice_title'>
               Comment utiliser VitrineCI ?
            </h2>

            <div className='notice_cont'>
                {notice_box.map((item) => (
                   <div className='notice_box' key={item.id}>
                      <p className='notice_box_ico'>{item.icon}</p>
                      <p className='notice_box_text'>{item.title}</p>
                   </div>
                ))}
            </div>
           </section>

            <section className='home_container' id='category'>
               <h2 className='category_title'> Parcourez et trouvez votre article idéal </h2>

               <div className='category_cont'  id='category_cont1'>
                {category1.map((item) => (
                   <Link to={item.url} className='category_items' key={item.id}>
                      <p className='category_items_text'>{item.title}</p>
                   </Link>
                ))}
               </div>

               <div className='category_cont'  id='category_cont2'>
                {category2.map((item) => (
                   <Link to={item.url} className='category_items' key={item.id}>
                      <p className='category_items_text'>{item.title}</p>
                   </Link>
                ))}
               </div>
           </section>
        </main>
    )
 }