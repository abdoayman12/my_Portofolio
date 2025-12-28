import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom';

function ScrollTop() {
    const location = useLocation();
    useEffect(() =>{
        scrollTo({
            top: 0,
            behavior: 'instant'
        })
    }, [location.pathname])
    return (
        <div>
        
        </div>
    )
}

export default ScrollTop;