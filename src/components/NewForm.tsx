import React, { Component } from 'react'
type Users ={
    email: string,
    password: string
    
}
type InitialState ={
    user: Users
}
export default class New_Form extends Component<{},InitialState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            user: {
                email: "",
                password: ""
            }
            
        }
    }
    handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log("Thông tin user", this.state.user);
        
    }
    handleChange=(e: React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
            this.setState({
                user:{
                    ...this.state.user,
                    [name]: value,
                    // email:value,
                    // password:value,
                }
            })
      
    }
  render() {
    return (
      <div>
       <form action="" onSubmit={this.handleSubmit}>
        <h1>Form đăng nhập 2</h1>
        <label htmlFor="">Email</label>
        <input type="text" 
            onChange={this.handleChange}
            name="email"
        /><br />
        <label htmlFor="" >Password</label>
        <input type="text" 
            onChange={this.handleChange} 
            name="password"
        />
        <br />
        <button>Đăng nhập</button>
       </form>
      </div>
    )
  }
}