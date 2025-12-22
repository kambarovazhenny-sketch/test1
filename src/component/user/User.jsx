import React from 'react'
import './User.css'

function User({data}) {
  return (
    <div className='block'>
        <div> {data.name } </div>
        <div> {data.age} </div>
        <img src={data.img}className='img' />
      
    </div>
  )
}

export default User
