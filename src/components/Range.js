import React from "react";

class Range extends React.Component {
    state =
        {
            value: "50"
        }
    range = (event) => {
        this.setState({ value: event.target.value })
    }
    render() {
        return (
            <>
                <input
                    min={0} max={1} step={.001}
                    type="range"
                    style={{ width: "38%" }}
                    value={this.state.value}
                    onChange={this.range}
                />
                <h3>{this.state.value}</h3>
            </>
        )
    }
}
export default Range;