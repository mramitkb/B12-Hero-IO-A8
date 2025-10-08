import React from 'react';

const Status = () => {
    return (
        <div className='bg-gradient-to-b from-[#7249E3] to-[#8D5EEA] text-white p-20 text-center'>
            <h1 className='text-5xl font-bold'>Trusted by Millions, Built for You</h1>
            <div className='mt-10 flex items-center justify-around'>
                <div className='space-y-5'>
                    <p className='text-sm text-[#E3DAFA]'>Total Downloads</p>
                    <h2 className='font-extrabold text-6xl'>29.6M</h2>
                    <p className='text-sm text-[#E3DAFA]'>21% more than last month</p>
                </div>
                <div className='space-y-5'>
                    <p className='text-sm text-[#E3DAFA]'>Total Reviews</p>
                    <h2 className='font-extrabold text-6xl'>906K</h2>
                    <p className='text-sm text-[#E3DAFA]'>46% more than last month</p>
                </div>
                <div className='space-y-5'>
                    <p className='text-sm text-[#E3DAFA]'>Active Apps</p>
                    <h2 className='font-extrabold text-6xl'>29.6M</h2>
                    <p className='text-sm text-[#E3DAFA]'>31 more will Launch</p>
                </div>
            </div>
        </div>
    );
};

export default Status;