import React from 'react';
import Navbar from '../components/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import Image1 from '../assets/arvin.jpg';
import Image2 from '../assets/ayush.jpg';
import Image3 from '../assets/parth.jpg';
import Image4 from '../assets/kavish.jpg';

const Aboutus = () => {
    return (
        <>
            <Navbar />
            <div className="about text-center rounded-lg shadow-lg p-3 pt-20 min-h-screen bg-linear-to-br from-[#F9E7B2]/20 via-white to-[#D34E4E]/5">
            <h1 className="text-4xl font-bold text-primary mb-4">About <span className="text-[#D34E4E]">Us</span></h1>
            <h2 className="text-2xl">Made with passion by:</h2> <br />
            <div className="details grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="member bg-linear-to-br from-[#F9E7B2]/50 to-[#D34E4E]/20 rounded-lg shadow p-6 text-secondary">
                    <h3 className="text-lg font-bold mb-4">Arvin Saini</h3>
                    <img src={Image1} alt="Arvin Saini" />
                    <div className="social-icons">
                        <a href="https://www.instagram.com/arvinsaini23/" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faInstagram} />
                        </a>
                        <a href="https://www.linkedin.com/in/ArvinSaini/" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faLinkedin} />
                        </a>
                        <a href="https://github.com/ArvinSaini" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faGithub} />
                        </a>
                    </div>
                </div>
                <div className="member bg-linear-to-br from-[#F9E7B2]/50 to-[#D34E4E]/20 rounded-lg shadow p-6 text-secondary">
                    <h3 className="text-lg font-bold mb-4">Ayush Garg</h3>
                    <img src={Image2} alt="Ayush Garg" />
                    <div className="social-icons">
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faInstagram} />
                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faLinkedin} />
                        </a>
                        <a href="https://github.com/Ayushgarg1185" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faGithub} />
                        </a>
                    </div>

                </div>
                <div className="member bg-linear-to-br from-[#F9E7B2]/50 to-[#D34E4E]/20 rounded-lg shadow p-6 text-secondary">
                    <h3 className="text-lg font-bold mb-4">Parth Sondhi</h3>
                    <img src={Image3} alt="Parth Sondhi" />
                    <div className="social-icons">
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faInstagram} />
                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faLinkedin} />
                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faGithub} />
                        </a>
                    </div>
                </div>
                <div className="member bg-linear-to-br from-[#F9E7B2]/50 to-[#D34E4E]/20 rounded-lg shadow p-6 text-secondary">
                    <h3 className="text-lg font-bold mb-4">Kavish Jakhu</h3>
                    <img src={Image4} alt="Kavish Jakhu" />
                    <div className="social-icons">
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faInstagram} />
                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faLinkedin} />
                        </a>
                        <a href="" target="_blank" rel="noopener noreferrer">
                            <FontAwesomeIcon className='h-10 pl-2 pr-2 pt-2 text-black' icon={faGithub} />
                        </a>
                    </div>
                </div>
            </div>
            <p className='pt-3'>You may check us out at our social media handles!</p>
        </div>
        </>
    );
};

export default Aboutus;