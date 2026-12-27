import React from 'react'
import loadingImage from './Assets/Logo.png'

const Loading = () => {
  return (
    <>
    <div className='loading-container'>
        <img src={loadingImage} alt="loading" />
    </div>
    </>
  )
}

export default Loading