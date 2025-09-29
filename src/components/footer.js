import Container from 'react-bootstrap/Container';
import { useState, useEffect } from 'react';

export default function AppFooter() {
    const [showTopBtn, setShowBtn] = useState(false);
    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                setShowBtn(true);
            }
            else {
                setShowBtn(false);
            }
        });
    }, []);

    function goTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
    return (
        <Container fluid>
            <div>&copy; 2025 Corporate. All rights reserved.</div>
            <div className='socials'>
                <ul>
                    <li>
                        <a href='https://www.facebook.com/'><i className="fab fa-facebook"></i></a>
                    </li>
                    <li>
                        <a href='https://www.x.com/'><i className="fab fa-twitter"></i></a>
                    </li>
                    <li>
                        <a href='https://www.linkedin.com/'><i className="fab fa-linkedin-in"></i></a>
                    </li>
                </ul>
            </div>
            {
                showTopBtn && (<div className='go-top' onClick={goTop}></div>)
            }
        </Container>
    )
}