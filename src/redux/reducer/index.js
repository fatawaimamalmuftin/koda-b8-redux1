import { combineReducers } from "@reduxjs/toolkit";
import counter from './counter.js';

const reducer = combineReducers({
    counter
})

export default reducer