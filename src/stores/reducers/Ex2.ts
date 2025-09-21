import type { ActionTypes } from "."

const usersState = [
    {
        id: 1,
    userName: "Nguyễn Văn A",
    gender: "Nam",
    dateBirth: '11/11/1111',
    address: "Thanh Xuân, Hà Nội"
    },
    {
        id: 2,
    userName: "Nguyễn Thị B",
    gender: "Nữ",
    dateBirth: '22/22/2222',
    address: "Cầu Giấy, Hà Nội"
    }
]

export const renderUserList = (state = usersState, action: ActionTypes) => {
    switch (action.type) {
    
        default:
            return state
    }
}