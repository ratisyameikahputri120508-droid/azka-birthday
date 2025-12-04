import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 

function TheBirthdayLetter() {
    const navigate = useNavigate();
    const [popupImage, setPopupImage] = useState(null);

    const openPopup = (imageSrc) => {
        setPopupImage(imageSrc);
    };

    const closePopup = () => {
        setPopupImage(null);
    };

    return (
        <div className="app">
            <div className="paper">
                <div className="letter">
                    <p></p>
                    <p>
                        happy birthday baby, di umur kamu yang sekarang,
                        semoga kamu menjadi pribadi yang lebih baik dari sebelumnya, panjang umur,
                        dipermudah segala urusannya, sehat selalu biar bisa bareng terus,
                        semoga semua harapan yang kamu simpen selama ini bisa terwujud satu persatu,
                        aku selalu dukung kamu dalam hal apapunn,
                        jadi manusia yang semakin kuat buat ngadepin dunia diluar sana yaa,
                        jangan kebanyakan nyalahin diri sendiri, semangat terus buat kedepannya sayang,
                        buat mama kamu bangga sama pencapaian kamu nantiii
                    
                    </p>
                    <p>
                        live well, i always pray for u here and of course.
                        i always support whatever choice u make, as long as its good for u beloved.
                    </p>
                    <p style={{ textAlign: "right" }}></p>
                    <p style={{ textAlign: "right" }}></p>
                </div>
            </div>

            <div className="title">
                <p>needs more?</p>
            </div>
            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/makasi.jpeg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">thanks</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sowwy.jpeg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sorry</span>
                </button>
            </div>

            <div className="img-btn">
                <button className="img-button" onClick={() => openPopup("img/senengg.jpeg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">happy</span>
                </button>
                <button className="img-button" onClick={() => openPopup("img/sadd.jpeg")}>
                    <img src="img/letter2.png" alt="letter" className="img-small"/>
                    <span className="btn-text">sad</span>
                </button>
            </div>

            <button className="btn" onClick={() => navigate("/")}>
                That's It!
            </button>

            {popupImage && (
                <div className="popup-overlay" onClick={closePopup}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <img src={popupImage} alt="Popup" className="popup-image" />
                        <button className="close-btn" onClick={closePopup}>X</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TheBirthdayLetter;
