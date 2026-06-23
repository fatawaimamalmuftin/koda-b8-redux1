import { createSlice} from '@reduxjs/toolkit'

const initialState = {
    num: 0,
}

const counter = createSlice({
    name:'counter',
    initialState,
    reducers: {
        add: function(state){
            state.num += 1;
        },

        redus: function(state){
            state.num -= 1;
        }
    }
})

export default counter.reducer
export const {add, redus } = counter.actions;