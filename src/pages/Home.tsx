import React from 'react'
import Noteform from '../components/Noteform'
import Notelist from '../components/Notelist'

const Home = () => {
  return (
    <div className='flex  items-center justify-center px-4 py-8 bg-gray-100 max-w-screen-md mx-auto w-full'>
     <div className='w-full'>
       <h1 className='text-3xl font-bold text-center mb-6'>Note Nest</h1>
       <div className='p-6 bg-white rounded-lg shadow-md space-y-4'>
        <Noteform />
       </div>
       <Notelist />
     </div>
    </div>
  ) 
}

export default Home
