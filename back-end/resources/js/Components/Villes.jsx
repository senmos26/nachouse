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
            <VilleImage src="../images/operations/image1.jpg" alt="image_op1" ville="Ville 1" href={""}/>
            <VilleImage src="../images/operations/image2.jpg" alt="image_op2" ville="Ville 2" href={""}/>
            <VilleImage src="../images/operations/image3.jpg" alt="image_op3" ville="Ville 3" href={""}/>
            <VilleImage src="../images/operations/image1.jpg" alt="image_op1" ville="Ville 4" href={""}/>
            <VilleImage src="../images/operations/image2.jpg" alt="image_op2" ville="Ville 5" href={""}/>
            <VilleImage src="../images/operations/image3.jpg" alt="image_op3" ville="Ville 6" href={""}/>
        </div>
    );
}

export default Villes;
