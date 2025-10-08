import React from 'react';
import errorImg from '../assets/images/error-404.png'
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div className='bg-[#F5F5F5] p-20 flex items-center justify-center'>
                <div className='space-y-10'>
                    <img className='object-cover' src={errorImg} alt="" />
                    <div className='space-y-3 text-center'>
                        <h1 className='text-5xl font-semibold'>Oops, Page not found!</h1>
                        <p className='text-xl'>The page you are looking for is not available.</p>
                        <div className='flex items-center justify-center'>
                            <Link to='/'><button className='btn bg-gradient-to-r from-[#6644E0] to-[#9463EC] text-white'>Go Back!</button></Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;