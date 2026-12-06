import React from 'react'

class Range extends React.Component
{
    state =
        {
            value: "0"
        }
    update = (e) => { this.setState({ value:e.target.value }) }
    render()
    {
        return (
            <>
                <input type="range" min={0} max={1} step={0.001} style={{ width: "25%" }} value={this.state.value} onChange={ this.update } />
                <h3>{ this.state.value }</h3>
            </>
        )
    }
}
export default Range;