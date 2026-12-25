import React,{useState,useEffect} from 'react';
import { motion } from 'framer-motion';

import { AppWrap,MotionWrap} from '../../wrapper';
import './About.scss';
import { urlFor,client } from '../../client';

// const abouts=[
//   {title: '', description: '',imgUrl:images.about01},
//   {title: 'BI Developer', description: 'I can create interactive dashboards using BI tools',imgUrl:images.about02},
//   {title: 'ML Engineer ',description:'I have good grasp of ML algorithms',imgUrl:images.about03},
//   {title: 'Web Automation', description: 'I can automate redundant tasks',imgUrl:images.about04},
// ]

const About = () => {

  const [abouts,setAbouts] =useState([]);
  useEffect(() => {
   const query ='*[_type == "abouts"]'
   client.fetch(query).then((data)=>{setAbouts(data);
   }); 
  }, []);
  
  return (
    <>
    <h3 className='head-text'>
      Passionate individual who thrives <span>developing end to end products</span><br />impacting <span> Businesses </span>
    </h3>
    <div className='app__profiles'>
      {abouts.map((about,index)=>(
        <motion.div
          whileInView={{opacity:1.2}}
          whileHover={{scale:1.1}}
          transition={{duration:0.5, type:'tween'}}
          className="app__profile-item"
          key={about.title+index}

        >
          <img src={urlFor(about.imgUrl)} alt={about.title}/>
         <h2 className='bold-text' style={{marginTop:20}}>{about.title}</h2>
         <p className='p-text' style={{marginTop:10}}>{about.description}</p>

        
        </motion.div>
      ))}
    </div>
    </>
  
    )
}

export default AppWrap(
  MotionWrap(About,'app__about'),
  'about',
  "app__whitebg"
);
