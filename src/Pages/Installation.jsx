import React, { useEffect, useState } from 'react';

import useAppsHook from '../Hooks/useAppsHook';
import Loading from './Loading';
import { getDataFromDB, removeDataFromDB } from '../Utility/addToDB';
import { useLoaderData } from 'react-router';
import MyInstallation from './MyInstallation';

const Installation = () => {

    const {loading} = useAppsHook();
    const [installed, setInstalled] = useState([]);
    const [sorted, setSorted] = useState("");
    const loaderApps = useLoaderData();

    useEffect(() => {
        const storedAppsData = getDataFromDB();
        const storedIdInNumber = storedAppsData.map(appsId => Number(appsId));
        
        const installedApps = loaderApps.filter(app => storedIdInNumber.includes(app.id));
        setInstalled(installedApps);
    }, [loaderApps])


    const handleUninstall = (id) => {
        removeDataFromDB(id);
        setInstalled((prev) => prev.filter((app) => app.id !== id));
    }

    if(loading) {
        return <Loading></Loading>
    }
    
    const handleSort = (() => {

        if(sorted === "asc") {
            return [...installed].sort((a, b) => a.downloads - b.downloads);
        }
        else if(sorted === "desc") {
            return [...installed].sort((a, b) => b.downloads - a.downloads);
        }
        else{
            return installed;
        }
    })();



    return (
        <div className='bg-[#F5F5F5] min-h-150'>
            <div className='w-11/12 mx-auto py-20'>
                <div className='text-center space-y-3'>
                    <h1 className='text-3xl md:text-4xl font-bold'>Your Installed Apps</h1>
                    <p className='text-sm md:text-lg text-[#617481]'>Explore All Trending Apps on the Market developed by us.</p>
                </div>
                {/* Sorting */}
                <div className='mt-10 flex items-center justify-between'>
                    <h2 className='text-lg md:text-xl font-semibold'>({installed.length}) Apps Found</h2>
                    <select value={sorted} onChange={e => setSorted(e.target.value)} className="select w-fit">
                        <option value="downloads">Sort By: Downloads</option>
                        <option value="asc">Low-High</option>
                        <option value="desc">High-Low</option>
                    </select>           
                </div>
                {/* Installed Card */}
                <div>
                    {handleSort.map(app => <MyInstallation app={app} key={app.id} handleUninstall={handleUninstall}></MyInstallation>)}
                </div>
            </div>
        </div>
    );
};

export default Installation;