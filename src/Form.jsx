import React, { useRef, useState } from 'react'

function Form() {
    const emailRef = useRef()
    const [username,setUsername] = useState("")
    console.log(username);
    const formSubmit = (e)=>{
        e.preventDefault()
        if(username){
            alert(username)
            setUsername("")
        }else{
            alert("Fill the form completely!!")
        }
    }
    
    const emailFocus = (e)=>{
        e.preventDefault()
        emailRef.current.focus()
        if(emailRef.current.value){
            alert(emailRef.current.value)
        }
    }
    const clearAll=()=>{
        setUsername("")
        emailRef.current.value=""
    }

  return (
    <div className='container p-5'>
        <h1 className='ps-5 ms-5 text-danger'>Form</h1>
        <form className="my-5 border w-50 rounded shadow">
            <div className="my-3 p-3">
                <input value={username} onChange={e=>setUsername(e.target.value)} type="text" placeholder='Username' className="form-control" />
            </div>
            <div className="my-3 p-3">
                <input ref={emailRef} type="text" placeholder='Email' className="form-control" />
            </div>
            <div className="my-3 p-3">
                <button onClick={formSubmit} className="btn btn-primary text-light m-2">Submit</button>
                <button onClick={emailFocus} className="btn btn-warning text-light">Focus Email</button>
                <button onClick={clearAll} type='button' className="btn btn-danger text-light">Reset </button>
            </div>
        </form>
    </div>
  )
}

export default Form