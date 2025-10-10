import React, { useEffect, useState } from 'react';
import useAppsHook from '../Hooks/useAppsHook';
import AppCard from './AppCard';
import { Link } from 'react-router';
import appErrorImg from '../assets/images/App-Error.png'
import Loading from './Loading';

const Apps = () => {
    const [search, setSearch] = useState('');
    const [searchedApps, setSearchedApps] = useState([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const {apps} = useAppsHook();
    
    useEffect(() => {
        if(!apps || apps.length === 0) {
            return;
        }
        setSearchLoading(true);

        // short loading
        const searchDelay = setTimeout(() => {
            const cleanSearch = search.trim().toLowerCase();
            const filteredApps = cleanSearch ? apps.filter(app => app.title.toLowerCase().includes(cleanSearch)) : apps;
            setSearchedApps(filteredApps);
            setSearchLoading(false);
        }, 400);

        return () => clearTimeout(searchDelay);
    }, [search, apps])
    

    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='text-center space-y-3'>
                    <h1 className='text-3xl md:text-4xl font-bold'>Our All Applications</h1>
                    <p className='text-sm md:text-lg text-[#617481]'>Explore All Apps on the Market developed by us. We code for Millions...</p>
                </div>
                {/* Search Functionality */}
                <div className='mt-10 flex items-center justify-between'>
                    <h2 className='text-base md:text-xl font-semibold'>({searchedApps.length}) Apps Found</h2>
                    <div className='w-40 md:w-fit'>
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
                            <input className='' value={search} onChange={e => setSearch(e.target.value)} type="search" required placeholder="Search Apps" />
                        </label>
                    </div>
                </div>
                
                {/* short loading */}
                {searchLoading ? (
                    <div>
                        <Loading></Loading>
                    </div>
                ): 

                    searchedApps.length === 0 
                    ?
                    (
                        <div className='text-center mt-12 space-y-5'> 
                            <div>
                                <img className='mx-auto' src={appErrorImg} alt="" />
                            </div>
                            <h3 className='text-3xl font-bold text-red-400'>OOPS!! APP NOT FOUND...</h3>
                            <p className='text-[#617481]'>The App you are requesting is not found on our system. Please try another apps.</p>
                            <Link to="/apps">
                                <button onClick={() => setSearch("")} className='btn rounded-lg py-5 px-8 text-white text-base md:text-lg bg-gradient-to-r from-[#6644E0] to-[#9463EC]'>Show All Apps</button>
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