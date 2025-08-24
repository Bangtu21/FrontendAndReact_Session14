import React, { Component } from 'react'

type State={
    sologan:string,
}

export default class ReactEx04 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            sologan:"Học code để đi làm",
        }
    }

    handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        this.setState({sologan:"Học code sẽ thành công. Cố lên!!!"})
    }

    shouldComponentUpdate(nextProps: Readonly<{}>, nextState: Readonly<State>, nextContext: any): boolean {
        return false;
    }
    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <p><b>Sologan: {this.state.sologan}</b></p>
                    <button>Change state</button>
                </form>
            </div>
        )
    }
}
