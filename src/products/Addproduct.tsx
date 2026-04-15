import React, { useState } from 'react';    


// filed(interface)는 제공된 인터페이스임 
interface formData {
    name: string;
    price: string;
    description: string;
    image: File | null;
    
}

const AddProduct = () => {  

    // 폼데이터를 상태관리
    const [formData, setFormData] = useState<{
        name: string;
        price: string;
        description: string;
        image: File | null;
    }>({
        name: '',
        price: '',
        description: '',
        image: null
    });


    const navigate = (path: string) => {
        // 페이지 이동 로직 (예: react-router-dom의 useNavigate 사용)
    }   

    // 입력값 변경핸들러
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, files } = e.target; 
        //텍스트 (숫자) 데이터, 파일 데이터 구분해야 함
        if(name === 'image' && files) {
            setFormData({
                ...formData,            
                image: files[0] // 파일 데이터는 첫 번째 파일로 설정
            })

        } else {
            setFormData({
                ...formData,
                [name]: value // name 속성에 따라 동적으로 업데이트
            }

            )}

        }

        

    // 폼 제출 핸들러
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // 기본동작 방지

        if(!formData.name || !formData.price || !formData.description || !formData.image) {
            alert('모든 필드를 입력해주세요');
            return;
        }
        // 가격 검증
        const price = parseFloat(formData.price);
        if (isNaN(price) || price <= 0) {
            alert('유효한 가격을 입력해주세요');
            return;
        }

        navigate('/products'); // 페이지 이동
    }  

    return(        
        <div className='add-product'>           
            <h2>상품 추가</h2>
            
            <form onSubmit={handleSubmit}>  
                    <div>
                        <label htmlFor="name">상품명:</label>
                        <input 
                        type="text" 
                        id= "name"
                        name="name"
                        placeholder="상품명을 입력하세요"       
                        value={formData.name}
                        onChange={handleChange}
                        
                        />
                                
                    </div>
                    <div>
                        <label htmlFor="price">가격:</label>
                        <input 
                        type="text" 
                        id= "price"
                        name="price"
                        placeholder="가격을 입력하세요"       
                        value={formData.price}
                        onChange={handleChange}
                        
                        />
                                
                    </div>
                    <div>
                        <label htmlFor="description">설명:</label>
                        <input 
                        type="text" 
                        id= "description"
                        name="description"
                        placeholder="설명을 입력하세요"       
                        value={formData.description}
                        onChange={handleChange}
                        
                        />
                                
                    </div>
                    <div>
                        <label htmlFor="image">이미지:</label>
                        <input 
                        type="file" 
                        id= "image"
                        name="image"
                        placeholder="이미지 URL을 입력하세요"       
                     
                        onChange={handleChange}
                        
                        />
                                
                    </div>
                    <button type="submit">추가</button>
            </form>
        </div>
    )

}

export default AddProduct