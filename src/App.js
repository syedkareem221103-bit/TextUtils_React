import './App.css';
import React, { useState } from 'react';
import Navbar from  './components/Navbar';
import About from './components/About';
import Textform from './components/textform';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Route,
  Routes
} from 'react-router';

function App() {
  const [mode, setmode] = useState('light');
  const [alert, setalert] = useState(null);
  const showAlert = (message, type) => {
    setalert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setalert(null);
    }, 2000);
  };
  const textform = (
    <Textform
      heading="Enter the text to analyze below"
      showAlert={showAlert}
      mode={mode}
    />
  );
  const toggleMode = () => {
    if (mode === 'light'){
      setmode ('dark');
      showAlert("Dark mode has been enabled", "success");
      document.title = "TextUtils -DarkModeOn"
      setInterval(()=>{
        document.title = "Install TextUtils"
      }, 2000);
      setInterval(()=>{
        document.title = " TextUtils usefull"
      }, 1500);
    }
    else{
      setmode ('light');
      showAlert("Light mode has been enabled", "success");
      document.title = "TextUtils -LightModeOn"
    }
  }
  return (
    <>
    <Router>
     <div className={`app ${mode}`}>
      <Navbar mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
        <div className="container my-3">
        <Routes>
          <Route path="/" element={textform} />
          <Route path="/Textform" element={textform} />
          <Route path="/About" element={<About />} />
        </Routes>
        </div>
      </div> 
    </Router>
    </>
  );
}

export default App;