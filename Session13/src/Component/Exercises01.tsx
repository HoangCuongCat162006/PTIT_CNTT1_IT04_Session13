import React, { Component } from "react";

class Exercises01 extends Component {
  state = {
    name: "Hoàng Cương Cát"
  };

  render() {
    return (
      <div>
        <h2>Họ và tên: {this.state.name}</h2>
      </div>
    );
  }
}

export default Exercises01;
