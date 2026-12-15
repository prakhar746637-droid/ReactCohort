import React from 'react'

const Usercard = ({user}) => {
  return (
    <div className='p-4 flex flex-col gap-4 border-black border rounded-2xl bg-amber-50'>
      <div className='w-50 h-60 rounded-2xl overflow-hidden'>
        <img className='h-full w-full' src={user.image} alt="image" />
      </div>
      <div>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
      </div>
      <button className='bg-red-800 text-amber-50 cursor-pointer p-3 rounded-2xl'>Delete</button>
    </div>
  )
}

export default Usercard
