import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import users from "../data/users.json"

//로그인 폼 데이터 타입 정의
interface SignInForm{
    username: string;
    password: string;
}

interface SignProps{
    onLogin: (username: string , role: string | null) => void;
}

const SignIn = ({onLogin}: SignProps) => {
    const [formData, setFormData] = useState<SignInForm>({
        username: '',
        password: ''
    })

    //로그인 결과 상태 관리(success/fail 등)
    const [loginResult, setLoginResult] = useState<string>('')

    const navigate = useNavigate();

    //입력값 상태 핸들러
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});
    }

    //폼 제출 핸들러
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault(); //새로고침 동작 방지
        const {username, password} = formData; //입력값 추출

        //유효성 검사
        if(!username || !password){
            alert("모든 필드를 입력하세요");
            return;
        }

        //로그인 일치 여부
        const user = users.find(user => 
            user.username === username && user.password === password)
        if(!user){ //검색한 user가 없으면
            // alert('아이디 또는 비밀번호가 올바르지 않습니다.');
            setLoginResult('fail');
            return;
        }

        onLogin(user.username, user.role) //로그인 성공시 부모 컴포넌트에 알림
        console.log("로그인 시도:", formData);

        //인증 권한에 따른 페이지 이동
        if(user.role === 'admin'){
            setLoginResult('success')
                 navigate('/DashBoard', {state: {username: user.username, role: user.role}}) //상품 목록으로 이동
            
        }

        else{
            setLoginResult('success')
            navigate('/products') //상품 목록으로 이동
        }
        
    }

    return(
        <div className="signin">
            <h2>로그인</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">아이디</label>
                    <input 
                        type="text" 
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="아이디를 입력하세요"
                    />
                </div>
                <div>
                    <label htmlFor="password">비밀번호</label>
                    <input 
                        type="password" 
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="비밀번호를 입력하세요"
                    />
                </div>
                <button type="submit">로그인</button>
            </form>

            <p className="signup-link">
                아직 계정이 없으신가요? <Link to="/signup">회원가입</Link>
            </p>
            {/* 로그인 오류 메시지 표시 */}
            {loginResult === 'fail' && <p className="error">로그인 실패, 다시 시도하세요</p>}

        </div>
    )
}

export default SignIn