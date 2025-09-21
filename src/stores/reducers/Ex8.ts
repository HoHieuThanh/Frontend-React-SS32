
interface LoginState {
  isLoggedIn: boolean;
  email: string | null;
}

const initialState: LoginState = {
  isLoggedIn: false,
  email: null,
};

type ActionTypes = {
  type: string;
  payload: {
    email: string;
  };
};


export default function loginReducer(state = initialState, action: ActionTypes) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        isLoggedIn: true,
        email: action.payload.email,
      };
    case "LOGOUT":
      return {
        isLoggedIn: false,
        email: null,
      };
    default:
      return state;
  }
}
