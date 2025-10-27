import React, { Component } from 'react'

export default class Car extends Component {
  constructor(){
    super()
    this.state = {
      userCar : "Demo"
    }
  }
  getCarName(userInput){
    this.setState({userCar:userInput})
  }
  render() {
    return (
      <div className='border rounded p-5 m-5 text-center'>
        <div className='d-flex'>
            <input onChange={e=>this.getCarName(e.target.value)} type="text" placeholder='Input your car!!!' className="form-control" />
            <button className="btn btn-primary ms-5">Add</button>
        </div>
        <h2 className="my-3">My car is : <span className='text-danger fs-1'>{this.state.userCar}</span></h2>
      </div>
    )
  }
}
