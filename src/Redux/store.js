import { configureStore } from "@reduxjs/toolkit";
import counterReducerSlices from './slices/counterSlice'




const store=configureStore({
    reducer:{
        counterReducer:counterReducerSlices
    }

})

export default store