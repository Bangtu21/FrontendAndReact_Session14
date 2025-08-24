import React, { Component } from 'react'
type state = {
  gender: string,
  optionGender:string,
}

export default class Exercise06 extends Component<{}, state> {
  constructor(props: {}) {
    super(props);
    this.state = {
      gender: "",
      optionGender:"",
    }
  }

  handleOnChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    this.setState({optionGender: e.target.value})
  }

  handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    this.setState({gender: this.state.optionGender})
  }
  render() {
    return (
      <div>
        <p>Giới tính: {this.state.gender}</p>
        <form action="" onSubmit={this.handleSubmit}>
          <input type="radio" name="ex06" value="Nam" onChange={this.handleOnChange}/>Nam
          <br />
          <input type="radio" name="ex06" value="Nữ" onChange={this.handleOnChange}/>Nữ
          <br />
          <input type="radio" name="ex06" value="Khác" onChange={this.handleOnChange}/>Khác
          <br />
          <button>Submit</button>
        </form>
      </div>
    )
  }
}
