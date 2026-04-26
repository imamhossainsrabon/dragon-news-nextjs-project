'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const MyNavLink = ({href, children}) => {
    const pathname = usePathname()
    console.log(pathname)
    const isActive = href === pathname
    return (
        <Link href={href} className={`${isActive && 'border-b-2 border-purple-500 pb-1'}`}>{children}</Link>
    );
};

export default MyNavLink;