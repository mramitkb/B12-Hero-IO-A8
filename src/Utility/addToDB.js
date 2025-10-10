import { Bounce, toast } from 'react-toastify';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)


// 1. get data from local storage
const getDataFromDB = () => {
    const dataAsSTR = localStorage.getItem('data');

    if(dataAsSTR) {
        const dataOfApps = JSON.parse(dataAsSTR);
        return dataOfApps;
    }
    else {
        return [];
    }
}

// 2. add new data or update data to local storage
const addDataToDB = (id) => {
    const dataOfApps = getDataFromDB();

    if(dataOfApps.includes(id)) {
        MySwal.fire({
            icon: "error",
            title: "Oops...",
            text: "App is already Installed!",
        });
    }
    else {
        dataOfApps.push(id);
        const setDataToDB = JSON.stringify(dataOfApps);
        localStorage.setItem("data", setDataToDB);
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
}

// 3. remove from local storage
const removeDataFromDB = (id) => {
    const storedData = getDataFromDB();
    const updateData = storedData.filter(data => Number(data) !== id);
    localStorage.setItem("data", JSON.stringify(updateData));
    toast.error('App uninstall Completed!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
}


export {getDataFromDB, addDataToDB, removeDataFromDB};