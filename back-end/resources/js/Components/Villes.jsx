import React from 'react';

function VilleOverlay({ ville }) {
    return (
        <div className="villes-overlay">
            <p>{ville}</p>
        </div>
    );
}

function VilleImage({ src, alt, ville ,href}) {
    return (
        <a className="image-container" href={href}>
            <img src={src} alt={alt} width={400} />
            <VilleOverlay ville={ville} />
        </a>
    );
}

function Villes() {
    return (
        <div className="villes-container">
            <VilleImage src="../images/operations/image5.jpg" alt="image_op1" ville="Berkane" href={""}/>
            <VilleImage src="../images/operations/image6.jpg" alt="image_op2" ville="Oujda" href={""}/>
            <VilleImage src="../images/operations/image7.jpg" alt="image_op3" ville="Fes" href={""}/>
            <VilleImage src="../images/operations/image4.jpg" alt="image_op1" ville="Rabat" href={""}/>
            <VilleImage src="../images/operations/image8.jpeg" alt="image_op2" ville="Casablanca" href={""}/>
            <VilleImage src="../images/operations/image9.jpg" alt="image_op3" ville="Tanger" href={""}/>
        </div>
    );
}

export default Villes;
