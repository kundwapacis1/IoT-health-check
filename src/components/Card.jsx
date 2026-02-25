import React from "react";

const Card = ({ title, children}) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg mb-4">{title}</h3>
            {children}
        </div>
    );
};
export default Card;
