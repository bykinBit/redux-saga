import runSaga from "./runSaga";
import { EventEmitter } from "events";
function createSagaMiddleware() {
    const channel = new EventEmitter();
    let boundRunSaga: (arg0: any) => any;
    function sagaMiddleware({ getStore, dispatch }: any) {
        boundRunSaga = runSaga.bind(null, { channel, getStore, dispatch })
        return function (next: any) {
            return function (action: any) {
                const result = next(action);
                channel.emit(action.type, action);
                return result;
            }
        }
    }
    sagaMiddleware.run = (saga: any) => boundRunSaga(saga);
    return sagaMiddleware;
}
export default createSagaMiddleware;
