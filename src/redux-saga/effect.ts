import * as effectTypes from './effectTypes';
export function take(actionType: any) {
    return {
        type: effectTypes.TAKE,
        actionType
    }
}
export function put(action: any) {
    return {
        type: effectTypes.PUT,
        action
    }
}
export function fork(saga: any) {
    return {
        type: effectTypes.FORK,
        saga
    }
}
