import {  useSelector } from "react-redux"

function Profile() {
    const user = useSelector((state: any) => state.profile);
    console.log(user);
    
  return (
    <div>
        <h2>Thông tin cá nhân</h2>
        <p>ID: {user.id}</p>
        <p>Tên: {user.userName}</p>
        <p>Giới tính: {user.gender}</p>
        <p>Ngày sinh: {user.dateBirth}</p>
        <p>Địa chỉ: {user.address}</p>
    </div>
  )
}

export default Profile