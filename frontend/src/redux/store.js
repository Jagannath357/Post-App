import {applyMiddleware, compose, createStore} from 'redux';
import { themeReducer } from './reducer/themeReducer';
import { persistStore, persistReducer } from "redux-persist";
import rootReducer from './reducer/rootReducer';
import local from "redux-persist/lib/storage";
const persistConfig = {
  key: "state",
  storage: local,
};
const persistedReducer = persistReducer(persistConfig, rootReducer)
const store = createStore(
    persistedReducer,
    compose(
        applyMiddleware(),
        window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
    )
);
let persistor = persistStore(store);
export {store, persistor};

