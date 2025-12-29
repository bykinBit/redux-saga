import { Component } from "react"
import { connect } from "react-redux";
import * as actionTypes from "../store/action-types";

interface Props {
    number: number;
    add: () => void;
    asyncAdd: () => void;
}

class Counter extends Component<Props> {
    render() {
        return (
            <div>
                <p>{this.props.number}</p>
                <button onClick={() => this.props.add()}>+</button>
                <button onClick={() => this.props.asyncAdd()}>asyncAdd</button>
            </div>
        )
    }
}

const mapStateToProps = (state: { number: number }) => ({
    number: state.number
});

const mapDispatchToProps = (dispatch: any) => ({
    add: () => dispatch({ type: actionTypes.ADD }),
    asyncAdd: () => dispatch({ type: actionTypes.ASYNC_ADD })
});

export default connect(mapStateToProps, mapDispatchToProps)(Counter);