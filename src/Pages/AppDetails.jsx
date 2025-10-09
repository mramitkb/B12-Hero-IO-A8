import React, { useState } from 'react';
import { useParams } from 'react-router';
import useAppsHook from '../Hooks/useAppsHook';
import downloadImg from '../assets/images/download.png'
import ratingImg from '../assets/images/ratings.png'
import reviewImg from '../assets/images/review.png'
import Chart from './Chart';
import { Bounce, toast } from 'react-toastify';
import Loading from './Loading';
// import Swal from 'sweetalert2'
// import withReactContent from 'sweetalert2-react-content'

// const MySwal = withReactContent(Swal)
const AppDetails = () => {
    const [install, setInstall] = useState(false);
    const {id} = useParams();
    const {apps, loading} = useAppsHook();
    
    const matchedApp = apps.find(app => app.id === Number(id));
    
    if(loading) {
        return <Loading></Loading>
    }

    const {image, title, companyName, description, downloads, ratingAvg, ratings, reviews, size} = matchedApp;

    const handleInstall = () => {
        setInstall(true)
        // Swal.fire({
        //     title: "Installed Successfully!",
        //     icon: "success",
        //     draggable: true
        // });  
        toast.success('Installed Successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });       

    }

    return (
        <div className='bg-[#F5F5F5]'>
            <div className='w-11/12 mx-auto py-20 hover:scale-101 transition ease-in-out'>
                <div className='flex gap-10 mb-10'>
                    <div className='w-3/12'>
                        <img className='w-full object-cover rounded-xl' src={image} alt="" />
                    </div>
                    <div className='flex-1'>
                        <div>
                            <h1 className='font-bold text-[32px]'>{title}</h1>
                            <p className='text-[#617481]'>Developed by <span className="bg-gradient-to-r from-[#6644E0] to-[#9463EC] bg-clip-text text-transparent font-bold">{companyName}</span></p>
                        </div>
                        <hr className='opacity-[0.2] text-gray-400 border-1 my-5'/>
                        <div className='flex items-center gap-5'>
                            <div className='space-y-2'>
                                <img src={downloadImg} alt="" />
                                <p>Downloads</p>
                                <p className='font-extrabold text-4xl'>{downloads}</p>
                            </div>
                            <div className='space-y-2'>
                                <img src={ratingImg} alt="" />
                                <p>Average Ratings</p>
                                <p className='font-extrabold text-4xl'>{ratingAvg}</p>
                            </div>
                            <div className='space-y-2'>
                                <img src={reviewImg} alt="" />
                                <p>Total Reviews</p>
                                <p className='font-extrabold text-4xl'>{reviews}K</p>
                            </div>
                        </div>
                        <div>
                            <button onClick={handleInstall} disabled={install} className='bg-[#00D390] text-white text-lg font-semibold mt-3 py-3 px-5 rounded-lg cursor-pointer'>{install ? "Installed" : `Install Now (${size}MB)`}</button>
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
                <div>
                    <h3 className='text-2xl font-semibold'>Description</h3>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;