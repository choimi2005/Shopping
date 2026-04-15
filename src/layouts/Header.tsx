import { use } from "react";
import { NavLink } from "react-router-dom"
import { useNavigate } from "react-router-dom";
interface HeaderProps {
    isLoggedIn: boolean;
    userId: string | null;
    onLogout: () => void;
}

const Header = ({ isLoggedIn, userId, onLogout }: HeaderProps) => {

    const navigate = useNavigate(); // 페이지 이동을 위한 훅 (react-router-dom)

    return(
        <div className="header">
            <nav>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/products'>상품 목록</NavLink>
                <NavLink to='/products/add'>상품 추가</NavLink>
                <NavLink to='/about'>About</NavLink>
                {isLoggedIn ? (
                    <div className="header-user-info">
                        <span>{userId}</span>
                        <button onClick={()=> {
                            onLogout();
                            navigate('/');
                        }}
                        className="logout-btn">로그아웃</button>
                    </div>
                ) : (
                    <NavLink to='/signin'>Sign In</NavLink>
                )}
                {/* <NavLink to='/signin'>Sign In</NavLink> --- IGNORE --- */}
            </nav>
        </div>
    )
}

export default Header