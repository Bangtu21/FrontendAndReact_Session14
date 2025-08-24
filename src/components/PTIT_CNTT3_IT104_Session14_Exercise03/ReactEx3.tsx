import React, { Component } from 'react'
type State = {
    first: string,
}

export default class ReactEx3 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            first: "Rikkei Academy",
        }
    }
    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({ first: "Rikkei Soft" });
    }
    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <p><b>Company: {this.state.first}</b></p>
                    <button>Change</button>
                </form>
            </div>
        )
    }
}
