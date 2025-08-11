import React from "react";

function Boton ( {nombre, numero="por defecto"} ) {
    return(
        <>
            <button>{numero}-{nombre}</button>
        </>

    )
};

export default Boton;