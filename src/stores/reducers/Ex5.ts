import type { ActionTypes } from ".";

const initialState: string = "Rikkei Academy";

export default function companyReducer(state = initialState, action: ActionTypes) {
  switch (action.type) {
    case "change":
      return "RikkeiSoft";
    default:
      return state;
  }
}
