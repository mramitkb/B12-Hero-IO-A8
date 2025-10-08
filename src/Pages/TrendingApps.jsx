import React from 'react';
import AppCard from './AppCard';
import useAppsHook from '../Hooks/useAppsHook';


const TrendingApps = () => {
    const {apps} = useAppsHook();

    const homeApps = apps.slice(0, 8);


    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='space-y-2 text-center'>
                    <h1 className='text-3xl md:text-4xl font-bold'>Trending Apps</h1>
                    <p className='text-[#627382] text-base md:text-xl'>Explore All Trending Apps on the Market developed by us.</p>
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-12'>
                        {homeApps.map(app => <AppCard app={app} key={app.id}></AppCard>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrendingApps;