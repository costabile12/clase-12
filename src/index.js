import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import Boton from './Boton'
import Card from './Card';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //Es incomodo encerrarlo en un div porque se involucra en el html y puede molestar en la maquetacion-> uso fragment <></>
  <>
    {/* cualquier tipo de dato que no sea un string lo tengo que poner entre llaves */}
    {/* <Boton numero={1} nombre="Juan" />
    <Boton numero={2} nombre="Benito" />
    <Boton numero={3} nombre="Jose" />
    <Boton numero={4} nombre="Sol" />
    <Boton />
    <Boton numero={6} nombre="Soy un componente"/> */}
    <Card nombre = "Leonel Messi" fecha = {1987} clubes={["Newells", "Barcelona","PSG","Inter Miami"]} mundial={true} late={false}/>
    <Card nombre = "Cristiano Ronaldo" fecha = {1985} clubes={["Sporting", "Manchester United","Real Madrid","Juventus", "All Nasarr"]} mundial={false} late={false}/>
  </>
  
);

