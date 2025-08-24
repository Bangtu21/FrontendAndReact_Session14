import React, { Component } from 'react'

type State = {
    fullName: string,
    email: string,
    password: string,
    address: string,
    error: {
        fullName: boolean,
        email: boolean,
        password: boolean,
    }
}

export default class Exercise07 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            fullName: "",
            email: "",
            password: "",
            address: "",
            error: {
                fullName: false,
                email: false,
                password: false,
            }
        }
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fullName = this.state.fullName;
        const email = this.state.email;
        const password = this.state.password;
        const address = this.state.address;

        const error = {
            fullName: fullName === "",
            email: email === "",
            password: password === "",
        };

        this.setState({ error });

        if (error.fullName || error.email || error.password) {
            return;
        }

        if (fullName && email && password) {
            const newUser = { fullName, email, password, address };
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            users.push(newUser)
            localStorage.setItem("users", JSON.stringify(users));
            alert("Đăng ký thành công");
            this.setState({
                fullName: "",
                email: "",
                password: "",
                address: "",
                error: {
                    fullName: false,
                    email: false,
                    password: false
                }
            })
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState({
            ...this.state,
            [name]: value,
        })
    }
    render() {
        return (
            <div>
                <h1>Đăng ký tài khoản</h1>
                <form action="" onSubmit={this.handleSubmit}>
                    <label htmlFor="">Tên sinh viên</label><br />
                    <input type="text"
                        name="fullName"
                        value={this.state.fullName}
                        onChange={this.handleChange} /><br />
                    <p style={{
                        color: "red",
                        display: this.state.error.fullName ? "block" : "none"
                    }}>Tên không được để trống</p>
                    {/* === */}
                    <label htmlFor="">Email</label><br />
                    <input type="text"
                        name="email"
                        value={this.state.email}
                        onChange={this.handleChange} /><br />
                    <p style={{
                        color: "red",
                        display: this.state.error.email ? "block" : "none"
                    }}>Email không được để trống</p>
                    {/* === */}
                    <label htmlFor="">Mật khẩu</label><br />
                    <input type="password"
                        name="password"
                        value={this.state.password}
                        onChange={this.handleChange} /><br />
                    <p style={{
                        color: "red",
                        display: this.state.error.password ? "block" : "none"
                    }}>Mật khẩu không được để trống</p>
                    {/* === */}
                    <label htmlFor="">Địa chỉ</label><br />
                    <input type="text"
                        name="address"
                        value={this.state.address}
                        onChange={this.handleChange} /><br />
                    <button>Đăng ký</button>
                </form>
            </div>
        )
    }
}
