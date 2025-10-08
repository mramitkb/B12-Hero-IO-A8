import React from 'react';
import { useParams } from 'react-router';
import useAppsHook from '../Hooks/useAppsHook';

const AppDetails = () => {
    const {id} = useParams();
    const {apps} = useAppsHook();
    
    // const matchedApp = apps.map(app => app.find)
    return (
        <div>
            
        </div>
    );
};

export default AppDetails;