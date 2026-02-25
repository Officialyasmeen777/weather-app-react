import React,{useState} from 'react';
import CurrentLocation from "./currentLocation";
import "./App.css";


function App() {
  return (
   <React.Fragment>
    <div className="container">
<CurrentLocation/>
    </div>
<div className="footer-info">
  Weather App Project | Developed by Yasmeen Bano (CSE Final Year) | Powered by OpenWeather API
</div>

   </React.Fragment>
  );
}

export default App;
