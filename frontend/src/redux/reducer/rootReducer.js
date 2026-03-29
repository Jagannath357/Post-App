import { combineReducers } from "redux";
import { themeReducer } from "./themeReducer";
import { statusReducer } from "./statusReducer";

const rootReducer = combineReducers({
    themeReducer,
    statusReducer
})

export default rootReducer;