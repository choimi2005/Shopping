
import { useLocation } from "react-router-dom"
import users from "../data/users.json"

const DashBoard = () => {
    
    const location = useLocation();
    const {username, role} =  location.state || {};  

    return(
        <div className="dashboard">
            <h2>관리자 대시보드 - {username}</h2>
            {role === 'admin' && (
                <>
                    <div>
                        <h3>회원현황</h3>    
                        <table>
                            <thead>
                                <tr>
                                    <th>회원 ID</th>
                                    <th>아이디</th>
                                    <th>권한</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.username}</td>
                                        <td>{user.role}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    )

}

export default DashBoard