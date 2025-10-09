import React from 'react';
import AppCard from './AppCard';
import useAppsHook from '../Hooks/useAppsHook';
import { Link } from 'react-router';
import Loading from './Loading';


const TrendingApps = () => {
    const {apps} = useAppsHook();


    const homeApps = apps.slice(0, 8);


    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='space-y-2 text-center'>
                    <h1 className='text-3xl md:text-4xl font-bold'>Trending Apps</h1>
                    <p className='text-[#627382] text-base md:text-lg'>Explore All Trending Apps on the Market developed by us.</p>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-12'>
                        {homeApps.map(app => <AppCard app={app} key={app.id}></AppCard>)}
                    </div>
                    <Link to="/apps">
                        <button className='btn rounded-lg py-5 px-8 text-white text-base md:text-lg bg-gradient-to-r from-[#6644E0] to-[#9463EC] mt-10'>Show All Apps</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TrendingApps;