import * as actionTypes from './action-types';

const initialState = { number: 0 };

function reducer(state = initialState, action: any) {
    switch (action.type) {
        case actionTypes.ADD:
            return { ...state, number: state.number + 1 };
        default:
            return state;
    }
}
export default reducer;
