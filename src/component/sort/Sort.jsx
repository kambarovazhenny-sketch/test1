import React,  { useState } from 'react'
import './sort.css'
import { data } from '../Data'
import User from '../user/User'

function Sort() {
  const [ age,setAge ] = useState ( )


  function  renderAge(){
    switch( age ){
      case 1:
        let age1 = data.filter(( el ) =>{
          return el.age <= 18
 } )
 return age1.map(( el ) =>{
  return <User data ={el}/>
 })
 case 2:
  let age2 = data.filter(( el ) =>{
  return el.age > 20 && el.age < 50
  } )
  return age2.map(( el ) => {
    return <User data ={ el } />
  } ) 

  case 3:
    return data.map(( el )=> {
      return<User data = { el}/>
    })
    default:
      return ""

 } }


 return (
  <div className='container'>
<div className='group'>
<button className='btn'onClick= { () => setAge ( 3 )}> All </button>
<button className='btn'onClick= { () => setAge ( 1 )}> -18 </button>
<button className='btn'onClick= { () => setAge ( 2 )}>  +20 & -50 </button>
</div>
<div className='box'> { renderAge()} </div>
  </div>
 )
}

export default Sort