import React, { Component } from 'react'

type State = {
    email: string,
    password: string,
    error: {
        email: boolean,
        password: boolean,
    }
}

export default class Exercise08 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
            password: "",
            error: {
                email: false,
                password: false
            }
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState({
            ...this.state,
            [name]: value,
        })
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const email = this.state.email;
        const password = this.state.password;
        const error = {
            email: email === "",
            password: password === "",
        };
        this.setState({ error });
        if (error.email || error.password) {
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");
        let checkUser = false;
        for (let i = 0; i < users.length; i++) {
            if (users[i].email === email && users[i].password === password) {
                checkUser = true;
                break;
            }
        }

        if (checkUser) {
            alert("Đăng nhập thành công");
            this.setState({
                email: "",
                password: "",
                error: {
                    email: false,
                    password: false
                }
            })
        }else{
            alert("Đăng nhập thất bại");
        }
    }
    render() {
        return (
            <div>
                <h1>Đăng nhập tài khoản</h1>
                <form action="" onSubmit={this.handleSubmit}>
                    <label htmlFor="">Email</label><br />
                    <input type="text" name="email" value={this.state.email} onChange={this.handleChange} /><br />
                    <p style={{
                        color: "red",
                        display: this.state.error.email ? "block" : "none"
                    }}>Email không được để trống</p>
                    <label htmlFor="">Mật khẩu</label><br />
                    <input type="text" name="password" value={this.state.password} onChange={this.handleChange} /><br />
                    <p style={{
                        color: "red",
                        display: this.state.error.password ? "block" : "none"
                    }}>Mật khẩu không được để trống</p>
                    <button>Đăng nhập</button>
                </form>
            </div>
        )
    }
}
