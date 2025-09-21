import { combineReducers } from "redux";
import { renderProfile } from "./Ex1";
import { renderUserList } from "./Ex2";
import { counter } from "./Ex3";
import randomReducer from "./Ex4";
import companyReducer from "./Ex5";
import themeReducer from "./Ex6";
import authReducer from "./Ex7";
import loginReducer from "./Ex8";

export type ActionTypes = {
    type: string;
    payload?: unknown;
}

const rootReducer = combineReducers({
    profile: renderProfile,
    userList : renderUserList,
    counter : counter,
    random: randomReducer,
    changeCompany: companyReducer,
    theme: themeReducer,
    user: authReducer,
    login: loginReducer,
});

export default rootReducer