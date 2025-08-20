import React, { Component } from 'react'
import Children_Comp from './Children_Comp'

interface State {
  fullName: string
}

class Parent_Comp extends Component<object, State> {
  state: State = {
    fullName: "Nguyễn Văn Nam"
  }

  render() {
    return (
      <div>
        <h2>Họ và tên bên component cha: {this.state.fullName}</h2>
        <Children_Comp fullName={this.state.fullName} />
      </div>
    )
  }
}

export default Parent_Comp
