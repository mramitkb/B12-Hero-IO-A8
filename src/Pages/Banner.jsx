import React from 'react';
import googleImg from '../assets/images/google.png'
import appleImg from '../assets/images/apple.png'
import heroImg from '../assets/images/hero.png'
import { Link } from 'react-router';

const Banner = () => {
    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto pt-20'>
                <div className='flex flex-col items-center space-y-5 text-center'>
                    <h1 className='font-extrabold text-4xl'>We Build <br /> <span className="inline-block bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent">Productive</span> Apps</h1>
                    <p className='text-sm w-[60%] text-[#617481]'>At <span className='bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent font-semibold'>HERO.IO</span>, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                    <div className='flex items-center gap-5'>
                        <a href="https://play.google.com/store/apps" target='_blank'>
                            <button className='btn'>
                                <img className='w-7' src={googleImg} alt="" />
                                <span>Google Play</span>
                            </button>
                        </a>
                        <a href="https://www.apple.com/app-store/" target='_blank'>
                            <button className='btn'>
                                <img className='w-7' src={appleImg} alt="" />
                                <span>App Store</span>
                            </button>
                        </a>
                    </div>
                    <div className='w-full'>
                        <img className='object-cover w-fit mx-auto' src={heroImg} alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;