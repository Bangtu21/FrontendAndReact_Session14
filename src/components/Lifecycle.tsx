import React, { Component } from 'react'

type InitialSate = {
    fullName: string,
}

export default class Lifecycle extends Component<{}, InitialSate> {
    constructor(props: {}) {
        super(props);
        this.state = {
            fullName: "Bàng Trọng Tú"
        }
    }

    componentDidMount(): void {
        console.log("componentDidMount được gọi");
        // thường dùng để gọi API lấy dữ liệu gắn vào DOM
        
    }

    changeName=()=>{
        this.setState({fullName:"Vua trò chơi"})
    }

    shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<InitialSate>, nextContext: any): boolean {
        return true;
    }

    componentDidUpdate(prevProps: Readonly<{}>, prevState: Readonly<InitialSate>, snapshot?: any): void {
        console.log("Quay về component didUpdate");
        
    }

    componentWillUnmount(): void {
        
    }

    render() {
        console.log("component re-render");
        
        return (
            <div>
                Vòng đời của một class components

                {/*
                    Vòng đời của 1 class components trải qua 3 giai đoạn
                    1. mountig(khởi tạo constructor, state, hiển thị dom ra giao diện)
                        + componentDidMount()
                    2. updating(khi props hoặc state thay đổi)
                    3. unmount(gỡ bỏ khỏi dom)
                */}
                <p>Họ và tên: {this.state.fullName}</p>
                <button onClick={this.changeName}>Click</button>
            </div>
        )
    }
}
