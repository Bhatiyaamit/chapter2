import React from 'react'

const Props = ({name,age,image}) => {
  return (
    <>
     <h1>this is my profile</h1> 
     <h1>name={name} </h1>
     <h1>age={age} </h1>
     <img src={image} alt={name} />
    </>
  )
}

export default Props
