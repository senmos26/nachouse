import React from 'react';


function OperationOverlay({ title }) {
    return (
        <div className="operations-overlay">
            <p>{title}</p>
        </div>
    );
}

function OperationImage({ src, alt, title }) {
    return (
        <div className="image-container">
            <img src={src} alt={alt} width={400} />
            <OperationOverlay title={title} />
        </div>
    );
}

function Operations(props) {
    return (
        <div>
            <div className="operation_pictures">
                <OperationImage src={"../images/operations/image1.jpg"} alt={"image_op1"} title={"Location Saisonnière"} />
                <OperationImage src={"../images/operations/image2.jpg"} alt={"image_op2"} title={"Vente"} />
                <OperationImage src={"../images/operations/image3.jpg"} alt={"image_op3"} title={"Location"} />
            </div>
        </div>
    );
}

export default Operations;
