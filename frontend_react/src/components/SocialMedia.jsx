import React from 'react'
import {BsTwitter,BsLinkedin,BsGithub,BsReddit } from 'react-icons/bs';
import { FaFacebookF} from 'react-icons/fa';

const SocialMedia = () => (
    <div className="app__social">
         <div>   
            <a href='https://twitter.com/capeofgoodcode' target='_blank' rel='noopener' ><BsTwitter /></a>
        </div>
        <div>   
            <a href='https://www.facebook.com/samyakkaumar.sahoo/' target='_blank' rel='noopener'><FaFacebookF /></a>
        </div>    
        <div>   
            <a href="https://www.linkedin.com/in/samyak-kumar-sahoo-b58a64175/" target='_blank' rel='noopener'><BsLinkedin /></a>
        </div>
        <div>   
            <a href="https://github.com/samyak1999" target='_blank' rel='noopener'><BsGithub /></a>
        </div>
        <div>   
            <a href="https://www.reddit.com/user/stinger_sks_22" target='_blank' rel='noopener'><BsReddit /></a>
        </div>
    </div>
  );


export default SocialMedia;