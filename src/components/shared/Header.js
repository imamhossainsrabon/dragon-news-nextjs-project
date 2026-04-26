import { format } from "date-fns";
import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';

const Header = () => {
    return (
        <div className='text-center py-8 space-y-4'>
            <Image src={logo} width={200} height={100} alt='logo' className='mx-auto' />
            <p className='text-[#706F6F] '>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), `EEEE MMM, dd yyyy`)}</p>

        </div>
    );
};

export default Header;