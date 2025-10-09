import React from 'react';
import logoImg from '../assets/images/logo.png'

const Loading = () => {
    return (
        <div className='flex items-center justify-center gap-3 my-20'>
            <img className='w-16 animate-spin' style={{animationDuration : "0.5s"}} src={logoImg} alt="" />
            <h1 className='text-4xl font-bold text-gray-500'>Loading...</h1>
        </div>
    );
};

export default Loading;