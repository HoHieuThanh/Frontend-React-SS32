import type { ActionTypes } from ".";

const initialState = {
    id: 1,
    userName: "Nguyễn Văn A",
    gender: "Nam",
    dateBirth: '11/11/1111',
    address: "Hà Nội"
};

export const renderProfile = (state = initialState, action: ActionTypes) => {
    switch (action.type) {
    
        default:
            return state
    }
}