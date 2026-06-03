import React from 'react'

const Buttons = (props) => {
    const buttons=['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
  return (
    //use map method to display all the array element in the array button
   <div className="flex justify-center flex-wrap">
    {buttons.map(button=> {
        return <button className="bg-gray-300 w-20 h-9 rounded-sm m-2 border" onClick={()=>props.onButtonClick(button)}>{button}</button>})}
         
        </div>
  )
}

export default Buttons
