import React, { use, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import  users  from '../data/users.json';

// 로그인 폼 데이터 타입 정의

interface SignInForm{

    username: string;
    password: string;

} 


interface SignInProps {
    onLogin: (username: string) => void; // 로그인 성공 시 호출되는 함수, username 전달


}


const SignIn = ({ onLogin }: SignInProps) => {
    const[formData, setFormData] = useState<SignInForm>({
            username: '',
            password: ''
        }

    ); 

     const [loginResult, setLoginResult] = useState<string>('');
     const navigate = useNavigate(); // 페이지 이동을 위한 훅 (react-router-dom)
    
     // 입력값 변경 핸들러
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

        // 폼 제출 핸들러
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // 새로고침 동작 방지 
        
        const { username, password } = formData; //입력값 추출

        // 로그인 결과 상태 관리 (success,fail 등)
       

       
        
        // 유효성 검사
        if (!username || !password) {
            alert('모든 필드를 입력해주세요');
            return;
        }
        
        // 로그인 일치 여부
        const user = users.find(user => user.username === username && user.password === password);

        if (!user) {
            
            alert('로그인 실패: 아이디 또는 비밀번호가 일치하지 않습니다');
            setLoginResult('fail');
            return;
        }

        if (user) {
           
            alert('로그인 성공');
            setLoginResult('success');
            onLogin(user.username); // 로그인 성공 시 부모 컴포넌트에 username 전달     
            navigate('/products'); // 로그인 성공 후 홈으로 이동
        } 
        console.log("로그인 시도", formData);
        
        
    }


    return (
        <div className='sign-in'>  
            <h2>로그인</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username">아이디:</label>
                    <input 
                    type="text" 
                    id= "username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="아이디를 입력하세요"
                    />
                </div>
                <div>
                    <label htmlFor="password">비밀번호:</label>
                    <input 
                    type="password" 
                    id= "password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange} 
                    placeholder="비밀번호를 입력하세요"
                    />
                </div>
                <button type="submit">로그인</button>
            
             
            </form>
            {loginResult === 'fail' && <p>로그인 실패: 아이디 또는 비밀번호가 일치하지 않습니다</p>}
        
           </div>
           
        )
}

export default SignIn;