import React from "react";
import { useState } from "react";
import Homepage from "./components/Homepage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Mappage from "./components/Mappage";
import Hforcast from "./components/Hforcast";
import Dforecast from "./components/Dforcast";
import Loginpage from "./components/Loginpage";
import Moredetails from "./components/Moredetails";
import Signup from "./components/Signup";
import Forgotpass from "./components/Forgotpass";
import Notification from "./components/Notification";
import Temperature from "./components/Temperature";
function App(){
    const [unit, setUnit] = useState("C"); // default Celsius

  return(
  
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Loginpage/>} />
      <Route path="/loginpage" element={<Loginpage/>} />
      <Route path="/homepage" element={<Homepage/>}/>
      <Route path="/mappage" element={<Mappage />} />
      <Route path="/hourly" element={<Hforcast/>} />
      <Route path="/day" element={<Dforecast/>} />
      <Route path="/more" element={<Moredetails/>} />
      <Route path="/signup" element={<Signup/>}/>
     <Route path="/forgot" element={<Forgotpass/>}/>
     <Route path="/settings" element={<Setting/>}/>
     <Route path="/notif" element={<Notification/>}/>
     <Route path="/temperature" element={<Temperature unit={unit} setUnit={setUnit} />} />

    </Routes>
    </BrowserRouter>
  );

}

export default App