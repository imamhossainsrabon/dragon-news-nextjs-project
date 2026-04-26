

import { Open_Sans } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png'
import MyNavLink from './MyNavLink';

export const openSans = Open_Sans({
    variable: "--font-opensans",
    subsets: ['latin'],
    weight: ['300', '400', '500', '600', '700', '800']
})

const Navbar = () => {
    return (
        <div className={`${openSans.className} w-full max-w-[1140px] mx-auto flex justify-between items-center mt-8 py-5`}>
            <div></div>
            <ul className='flex justify-between items-center gap-3'>
                <li><MyNavLink href={'/'}>Home</MyNavLink></li>
                <li><MyNavLink href={'/about'}>About</MyNavLink></li>
                <li><MyNavLink href={'/career'}>Career</MyNavLink></li>
            </ul>
            <div className='flex justify-between items-center gap-3'>
                <Image
                    src={userAvatar}
                    width={41}
                    height={41}
                    alt="Picture of the author"
                />
                <button className='btn bg-[#403F3F] text-white w-full max-w-[140px] rounded-none'>Login</button>
            </div>

        </div>
    );
};

export default Navbar;