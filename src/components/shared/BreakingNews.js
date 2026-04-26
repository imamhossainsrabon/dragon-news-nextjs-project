import { Span } from 'next/dist/trace';
import { Tilt_Neon } from 'next/font/google';
import React from 'react';
import Marquee from "react-fast-marquee";

const news = [
    {id: "1", title: "Breaking News: Major Event Unfolds in the City"},
    {id: "2", title: "Breaking News : New Policty Announced by the Government"},
    {id: "3", title: "Breaking News: Sports Team Wins Championship"},    
]

const BreakingNews = () => {
    return (
        <div className='container px-2 mx-auto flex justify-center items-center gap-4 bg-gray-200 py-4'>
            <button className='btn text-white bg-purple-500' >Latest News</button>
            <Marquee pauseOnHover={true} className=''>
                {news.map(n=> <span key={n.id}> {n.title} </span>)}
            </Marquee>
        </div>
    );
};

export default BreakingNews;