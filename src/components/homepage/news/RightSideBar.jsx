import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSideBar = () => {
    return (
        <div className='px-3 py-5'>
            <h2 className='text-xl font-bold mb-5'>Login With</h2> 
            <div className='flex flex-col gap-3'>
            <button className='cursor-pointer p-2 flex justify-center items-center gap-2 border-blue-500 text-blue-500 border-1'><FaGoogle />Login with Google</button>
            <button className='cursor-pointer p-2 flex justify-center items-center gap-2 border-black-500 text-black border-1'><FaGithub />Login with Github</button>
            </div>
        </div>
    );
};

export default RightSideBar;