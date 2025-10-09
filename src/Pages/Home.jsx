import React, { Suspense } from 'react';
import Banner from './Banner';
import Status from './Status';
import TrendingApps from './TrendingApps';
import useAppsHook from '../Hooks/useAppsHook';
import Loading from './Loading';

const Home = () => {
    const {loading} = useAppsHook();
    if(loading) {
        return <Loading></Loading>
    }
    return (
        <div>
            <Banner></Banner>
            <Status></Status>
            <TrendingApps></TrendingApps>
        </div>
    );
};

export default Home;