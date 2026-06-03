import React from 'react'

const Display = (props) => {
  return (
    <input type="text" className="bg-gray-100 m-5 w-70 h-15 rounded-2xl text-center border " value={props.calVal} readOnly/>
  )
}

export default Display
