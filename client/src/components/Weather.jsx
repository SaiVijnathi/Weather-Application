import React, { useEffect } from 'react'

export const Weather = () => {
    useEffect(()=>{
        navigator.geolocation.getCurrentPosition(success, error);
    },[])
  return (
    <div>

    </div>
  )
}
