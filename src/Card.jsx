function Card ( {nombre, fecha, clubes, mundial, late} ) {

    return(
        <div style={{backgroundColor: mundial? "gold":"white"}}>
             
            {/* <h1 style={{backgroundColor:"black", color:"white"}}>Estilo en linea</h1> para estilos en line se utilizan dos llaves */}
            
            <h1>{nombre.toLowerCase()==="leonel messi"? nombre+"🐐":nombre}</h1>
            <small>{fecha}</small>
            <p>{clubes}</p>
            <small>¿Gano un mundial?: {mundial? "🏆":"❌"}</small>
            <h5>¿Late?: {late? "✅":"❌"}</h5>
        </div>
    )
};

export default Card;