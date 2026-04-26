import React from 'react';

const NewsDetailsPage = async({params}) => {
    const {id} = await params
    
    return (
        <div>
            This is News Details Page
        </div>
    );
};

export default NewsDetailsPage;