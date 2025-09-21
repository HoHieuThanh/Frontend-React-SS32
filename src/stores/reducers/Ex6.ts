import type { ActionTypes } from ".";

const savedTheme = localStorage.getItem("theme") || "light";

export default function themeReducer(state = savedTheme, action: ActionTypes) {
  switch (action.type) {
    case "toggle":
      { const newTheme = state === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme; }
    default:
      return state;
  }
}
