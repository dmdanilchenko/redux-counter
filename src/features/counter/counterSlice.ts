import { createSlice } from "@reduxjs/toolkit";

interface CounterState {
    value: number;
    history: number[];
}

const initialState: CounterState = {
    value: 0,
    history: [],
};

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1;
            state.history.push(state.value);
        },
        decrement: (state) => {
            state.value -= 1;
            state.history.push(state.value);
        },
        reset: (state) => {
            state.value = 0;
            state.history = [];
        },
    },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
