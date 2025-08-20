import React, { Component } from 'react'

 class Exercise02 extends Component {
    state ={
        id: "1",
        name:"Hoàng Cương Cát",
        date:"01/06/2006",
        Address:"Thanh Xuân-Hà Nội"
    }


  render() {
    return (
      <div>
        <h2>ID : {this.state.id}</h2>
        <h2>Tên : {this.state.name}</h2>
        <h2>Ngày sinh: {this.state.date}</h2>
        <h2>Địa chỉ : {this.state.Address}</h2>
      </div>
    )
  }
}
export default Exercise02
