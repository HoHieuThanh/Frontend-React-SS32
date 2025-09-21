import { useSelector } from "react-redux"

function UserList() {
    const userList = useSelector((state: any) => state.userList);
    console.log(userList)
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Họ và tên</th>
                    <th>Giới tính</th>
                    <th>Ngày sinh</th>
                    <th>Địa chỉ</th>
                    <th>Chức năng</th>
                </tr>
            </thead>
            <tbody>
                {userList.map((user: any) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.userName}</td>
                        <td>{user.gender}</td>
                        <td>{user.dateBirth}</td>
                        <td>{user.address}</td>
                        <td><button>Sửa</button> <button>Xóa</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default UserList