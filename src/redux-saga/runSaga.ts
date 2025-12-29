import * as effectTypes from './effectTypes';
function runSaga(env: any, saga: any) {
    const { channel, getStore, dispatch } = env;
    const it = typeof saga === 'function' ? saga() : saga;
    function next() {
        const { value: effect, done } = it.next();
        if (done) return;
        if (!effect) return;
        if (typeof effect[Symbol.iterator] === 'function') {
            runSaga(env, effect);
            // next();
        } else if (effect instanceof Promise) {
            effect.then(next).catch(next);
        } else {
            switch (effect.type) {
                case effectTypes.TAKE:
                    channel.once(effect.actionType, next);
                    break;
                case effectTypes.PUT:
                    dispatch(effect.action);
                    next();
                    break;
                default:
                    break;
            }
        }
    }
    next();
}
export default runSaga;