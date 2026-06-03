
import Display from "./components/Display"
import Buttons from "./components/Buttons"
import { useState } from "react"
function App() {
  const [calVal,setCalVal]=useState(" ");
  const onButtonClick=(buttonText)=>{
    if(buttonText === 'c'){
    setCalVal("");
    }
    else if(buttonText === '='){
      const result=eval(calVal);
      setCalVal(result);
    }
    else{
      const newDisplayVal=calVal + buttonText;
      setCalVal(newDisplayVal);
    }

  }

  return (
    <>
      <div className="border-2 h-120 w-80 rounded-2xl  ">
        <Display calVal={calVal}/>
        <Buttons onButtonClick={ onButtonClick}/>
      </div>
    </>
  )
}

export default App
