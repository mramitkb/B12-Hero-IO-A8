import React from 'react';
import downloadImg from '../assets/images/download.png'
import ratingImg from '../assets/images/ratings.png'
import useAppsHook from '../Hooks/useAppsHook';
import Loading from './Loading';

const Installation = () => {

    const {loading} = useAppsHook();

    if(loading) {
        return <Loading></Loading>
    }
    const handleSort = (type) => {
        console.log("got it", type);
    }
    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='text-center space-y-3'>
                    <h1 className='text-4xl font-bold'>Your Installed Apps</h1>
                    <p className='text-lg text-[#617481]'>Explore All Trending Apps on the Market developed by us.</p>
                </div>
                {/* Sorting */}
                <div className='mt-10 flex items-center justify-between'>
                    <h2 className='text-xl font-semibold'>(0) Apps Found</h2>
                    <div className="dropdown dropdown-bottom">
                        <div tabIndex={0} role="button" className="btn m-1">Sort By :Downloads</div>
                        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                            <li><a onClick={() => handleSort("High-Low")}>High-Low</a></li>
                            <li><a onClick={() => handleSort("Low-High")}>Low-High</a></li>
                        </ul>
                    </div>           
                </div>
                <div className='flex items-center justify-between bg-white p-5 mt-5 rounded-xl'>
                    <div className='flex items-center gap-5'>
                        <div className=''>
                            <img className='w-16' src="https://i.ibb.co.com/4nr2F03t/Travel-Map.png" alt="" />
                        </div>
                        <div className='space-y-2'>
                            <h1 className='text-xl font-medium'>Forest: Focus for Productivity</h1>
                            <div>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center justify-center gap-2'>
                                        <img className='w-4' src={downloadImg} alt="" />
                                        <p className=' text-[#00D390]'>9M</p>
                                    </div>
                                    <div className='flex items-center justify-center gap-2'>
                                        <img className='w-4' src={ratingImg} alt="" />
                                        <p className=' text-[#FF8811]'>5</p>
                                    </div>
                                    <p>258 MB</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <button className='bg-[#00D390] text-white text-lg font-semibold mt-3 py-1 px-3 rounded-lg cursor-pointer'>
                            Uninstall
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Installation;