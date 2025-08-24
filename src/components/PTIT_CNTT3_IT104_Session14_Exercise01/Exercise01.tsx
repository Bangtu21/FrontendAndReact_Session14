import React, { Component } from 'react'

type State={
    name:string,
}

export default class Exercise01 extends Component<{}, State> {
    constructor(props:{}){
        super(props);
        this.state={
            name:"Bàng Trọng Tú",
        }
    }
  render() {
    return (
      <div>
        <h1>Tôi là {this.state.name}</h1>
      </div>
    )
  }
}
