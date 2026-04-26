import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className='h-[80vh] flex justify-center items-center flex-col gap-3 '>
            <h2>This page is not found</h2>
            <Link className='btn' href={'/'}>
            Home
            </Link>
        </div>
    );
};

export default NotFoundPage;