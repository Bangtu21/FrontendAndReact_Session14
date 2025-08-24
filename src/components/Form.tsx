import React, { Component } from 'react'

type InitialSate={
    email: string,
    password: string,
}

export default class Form extends Component<{}, InitialSate> {
    constructor(props:{}){
        super(props);
        this.state={
            email:"",
            password:"",
        }
    }
    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        console.log(`Thông tin người nhập Email:${this.state.email} và Password:${this.state.password}`);
        
        e.preventDefault();
    }
    handleChangeEmail=(e:React.ChangeEvent<HTMLInputElement>)=>{
        // console.log("Giá trị người dùng nhập: ", e.target.value);
        this.setState({email:e.target.value});
    }

    handleChangePassword=(e:React.ChangeEvent<HTMLInputElement>)=>{
        this.setState({password:e.target.value});
    }
    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h1>Form đănh nhập</h1>
                    <label htmlFor="">Email</label>
                    <input 
                        type="text" 
                        onChange={this.handleChangeEmail}
                    />
                    <br />
                    <label htmlFor="">Password</label>
                    <input 
                        type="text"
                        onChange={this.handleChangePassword} 
                    />
                    <br />
                    <button>Login</button>
                </form>
            </div>
        )
    }
}
