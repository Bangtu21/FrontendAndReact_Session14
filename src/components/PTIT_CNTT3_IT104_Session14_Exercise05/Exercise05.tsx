import React, { Component } from 'react'

type Info = {
    productCode: string,
    productName: string,
    price: number,
    quantity: number,
}

type InitialSate = {
    pro: Info,
}

export default class Exercise05 extends Component<{}, InitialSate> {
    constructor(props:{}){
        super(props);
        this.state={
            pro:{
                productCode:"",
                productName:"",
                price: 0,
                quantity: 0,
            }
        }
    }
    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(this.state.pro);
        
    }

    handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name, value} = e.target;
            this.setState({
                pro:{
                    ...this.state.pro,
                    [name]:value
                }
            })
    }
    render() {
        return (
            <div>
                <h1>Thêm sản phẩm mới</h1>
                <form action="" onSubmit={this.handleSubmit}>
                    <label htmlFor="">Mã sản phẩm</label><br />
                    <input type="text" onChange={this.handleChange} name="productCode"/><br />
                    <label htmlFor="">Tên sản phẩm</label><br />
                    <input type="text" onChange={this.handleChange} name="productName"/><br />
                    <label htmlFor="">Giá</label><br />
                    <input type="text" onChange={this.handleChange} name="price"/><br />
                    <label htmlFor="">Số lượng</label><br />
                    <input type="number" onChange={this.handleChange} name="quantity"/><br />
                    <button>Đăng ký</button>
                </form>
            </div>
        )
    }
}
