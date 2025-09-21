import type { ActionTypes } from "."

const initialState = 0

export const counter = (state = initialState, action : ActionTypes) => {
    switch (action.type) {
        case 'increase':
            return state + 1
        case 'decrease':
            return state - 1
        default:
            return state
    }

}