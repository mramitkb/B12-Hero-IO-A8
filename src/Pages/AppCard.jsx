import React from 'react';
import downloadImg from '../assets/images/download.png'
import ratingImg from '../assets/images/ratings.png'
import { Link } from 'react-router';

const AppCard = ({app}) => {
    const {id, image, title, downloads, ratingAvg} = app;
    return (
        <Link to={`/apps/${id}`}>
            <div className='bg-white p-3 rounded-xl space-y-3 hover:scale-105 transition ease-in-out'>
                <div className='overflow-hidden'>
                    <img className='rounded-2xl w-full object-cover' src={image} alt="" />
                </div>
                <h1 className='font-semibold text-xl text-start'>{title}</h1>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center justify-center gap-1 bg-[#F1F5E8] px-2 py-1 rounded-lg'>
                        <img className='w-4' src={downloadImg} alt="" />
                        <p className=' text-[#00D390]'>{downloads}M</p>
                    </div>
                    <div className='flex items-center justify-center gap-1 bg-[#FFF0E1] px-2 py-1 rounded-lg'>
                        <img className='w-4' src={ratingImg} alt="" />
                        <p className=' text-[#FF8811]'>{ratingAvg}</p>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default AppCard;