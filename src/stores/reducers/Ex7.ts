
interface User {
  email: string;
  password: string;
}

const initialState: User | null = null;

type ActionTypes = {
  type: string;
  payload: User;
};


export default function authReducer(state = initialState, action: ActionTypes) {
  switch (action.type) {
    case "register":
      return {
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
}
