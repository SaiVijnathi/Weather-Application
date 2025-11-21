import React, { useEffect } from 'react'

export const Weather = () => {
    useEffect(()=>{
        navigator.geolocation.getCurrentPosition();
    },[])
  return (
    <div>

    </div>
  )
}
