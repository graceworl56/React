import React, { useState } from 'react' //this file using state

const Color = () => {
    const [divStyle,setDivStyle] = useState({height:'100vh',backgroundColor:''})//usestate=predefined hook
     //let divStyle = {height:'100vh',backgroundColor:''}
     
     
     const changeColor = (btnColor)=>{
      //alert(btnColor)
      //divStyle = {height:'100vh',backgroundColor:btnColor}
      setDivStyle({height:'100vh',backgroundColor:btnColor})
      console.log(divStyle);
      
     }
  return (
    <div style={divStyle} className='d-flex justify-content-center align-items-center'>
        <button onClick={()=>changeColor('red')} className='btn btn-danger mx-2'>Red</button>
        <button onClick={()=>changeColor('green')} className='btn btn-success mx-2'>Green</button>
        <button onClick={()=>changeColor('blue')} className='btn btn-primary mx-2'>Blue</button>
    </div>
  )
}
export default Color
