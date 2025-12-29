import * as actionTypes from "./action-types"
import { put, take } from "../redux-saga/effect"
function delay(ms: number) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms)
    })
}
function* workerSaga() {
    yield delay(1000)
    yield put({ type: actionTypes.ADD })
}
function* watcherSaga() {
    // while (true) {
    yield take(actionTypes.ASYNC_ADD);
    yield workerSaga();
    // }
}
function* rootSaga() {
    yield watcherSaga();
    console.log('done');

}
export default rootSaga;