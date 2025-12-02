import React from 'react'

const NameList = () => {
  const names = ['Alice', 'Bob', 'Charlie', 'David'];
  return (
    <div>
        <h2>Name List of students</h2>
        <ul>
            {
                names.map((name, index) => (
                    <li key={index}>{name}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default NameList
