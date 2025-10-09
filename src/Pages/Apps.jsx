import React, { useState } from 'react';
import useAppsHook from '../Hooks/useAppsHook';
import AppCard from './AppCard';
import { Link } from 'react-router';

const Apps = () => {
    const [search, setSearch] = useState('');
    const {apps} = useAppsHook();
    
    const cleanSearch = search.trim().toLowerCase();

    const searchedApps = cleanSearch ? apps.filter(app => app.title.toLowerCase().includes(cleanSearch)) : apps;
    
    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='text-center space-y-3'>
                    <h1 className='text-5xl font-bold'>Our All Applications</h1>
                    <p className='text-lg text-[#617481]'>Explore All Apps on the Market developed by us. We code for Millions...</p>
                </div>
                {/* Search Functionality */}
                <div className='mt-10 flex items-center justify-between'>
                    <h2 className='text-2xl font-semibold'>({searchedApps.length}) Apps Found</h2>
                    <div>
                        <label className="input">
                            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                                >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                                </g>
                            </svg>
                            <input value={search} onChange={e => setSearch(e.target.value)} type="search" required placeholder="Search Apps" />
                        </label>
                    </div>
                </div>
                
                {searchedApps.length === 0 
                ?
                (
                    <div className='text-center mt-12'> 
                        <h3 className='text-5xl font-bold text-red-400'>No Apps Found!</h3>
                        <Link to="/apps">
                            <button onClick={() => setSearch("")} className='btn rounded-lg py-5 px-8 text-white text-base md:text-lg bg-gradient-to-r from-[#6644E0] to-[#9463EC] mt-10'>Show All Apps</button>
                        </Link>
                    </div>
                )
                :
                (
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-4'>
                        {searchedApps.map(app => <AppCard app={app} key={app.id}></AppCard>)}
                    </div>
                )
                }
            </div>
        </div>
    );
};

export default Apps;