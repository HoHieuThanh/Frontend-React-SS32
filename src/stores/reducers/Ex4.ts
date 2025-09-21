import type { ActionTypes } from ".";

const initialState: number[] = [];

export default function randomReducer(state = initialState, action: ActionTypes) {
  switch (action.type) {
    case "add-random":
      return [...state, action.payload];
    default:
      return state;
  }
}
