import React from 'react'

interface Props {
  fullName: string
}

class Children_Comp extends React.Component<Props> {
  render() {
    return (
      <div>
        <h3>Họ và tên bên component con: {this.props.fullName}</h3>
      </div>
    )
  }
}

export default Children_Comp
