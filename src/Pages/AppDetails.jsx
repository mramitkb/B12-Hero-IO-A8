import React, { useState } from 'react';
import { useParams } from 'react-router';
import useAppsHook from '../Hooks/useAppsHook';
import downloadImg from '../assets/images/download.png'
import ratingImg from '../assets/images/ratings.png'
import reviewImg from '../assets/images/review.png'
import Chart from './Chart';
import Loading from './Loading';
import { addDataToDB } from '../Utility/addToDB';

const AppDetails = () => {
    const [install, setInstall] = useState(false);
    const {id} = useParams();
    const {apps, loading} = useAppsHook();
    
    const matchedApp = apps.find(app => app.id === Number(id));
    
    if(loading) {
        return <Loading></Loading>
    }

    const {image, title, companyName, description, downloads, ratingAvg, ratings, reviews, size} = matchedApp;
    // console.log(appId);

    const handleInstall = (appId) => {
        setInstall(true)
        
        addDataToDB(appId);
    }

    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20 hover:scale-101 transition ease-in-out'>
                <div className='flex gap-3 md:gap-10 mb-10'>
                    <div className='w-fit md:w-3/12'>
                        <img className='w-full object-cover rounded-xl' src={image} alt="" />
                    </div>
                    <div className='md:flex-1'>
                        <div>
                            <h1 className='font-bold text-[32px]'>{title}</h1>
                            <p className='text-[#617481]'>Developed by <span className="bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent font-bold">{companyName}</span></p>
                        </div>
                        <hr className='opacity-[0.2] text-gray-400 border-1 my-5'/>
                        <div className='flex items-center gap-5'>
                            <div className='space-y-2'>
                                <img src={downloadImg} alt="" />
                                <p className='text-sm md:text-base'>Downloads</p>
                                <p className='font-medium md:font-extrabold text-xl md:text-4xl'>{downloads}M</p>
                            </div>
                            <div className='space-y-2'>
                                <img src={ratingImg} alt="" />
                                <p className='text-sm md:text-base'>Average Ratings</p>
                                <p className='font-medium md:font-extrabold text-xl md:text-4xl'>{ratingAvg}</p>
                            </div>
                            <div className='space-y-2'>
                                <img src={reviewImg} alt="" />
                                <p className='text-sm md:text-base'>Total Reviews</p>
                                <p className='font-medium md:font-extrabold text-xl md:text-4xl'>{reviews}K</p>
                            </div>
                        </div>
                        <div>
                            <button onClick={() => handleInstall(id)} disabled={install} className='bg-[#00D390] text-white md:text-lg font-semibold mt-3 py-2 px-3 md:py-3 md:px-5 rounded-lg cursor-pointer'>{install ? "Installed" : `Install Now (${size}MB)`}</button>
                        </div>
                    </div>
                </div>
                <hr className='opacity-[0.2] text-gray-400 border-1 my-5'/>
                {/* Rechart */}
                <div>
                    <h1 className='text-2xl font-semibold'>Ratings</h1>
                    <div>
                        <Chart ratings={ratings}></Chart>
                    </div>
                </div>
                <hr className='opacity-[0.2] text-gray-400 border-1 my-5'/>
                <div className='space-y-3'>
                    <h3 className='text-2xl font-semibold'>Description</h3>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;