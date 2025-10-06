import React from "react";
import "./App.css";

function App(){
  return(
    <div className="app">
      <div className="header">
        <header>
          <h1>FOUNDATION DAY OF SCHOOL ABC</h1>
        </header>
        <nav>
          <a href="Home">HOME</a>
          <a href="About">ABOUT</a>
          <a href="Schedule">SCHEDULE</a>
          <a href="Contact">CONTACT</a>
        </nav>
      </div>
      <div className="details">
        <p><strong>Purpose: We are proud to announce the School's 36th Foundation Day, a day that is going to be filled with joy and pride.It is going to be held on 31st October</strong></p>
      </div>
      <div className="Schedule">
        <ul>
          <li>10AM-11:30AM    : OPENING CEREMONY AND FORMAL PROGRAMME</li>
          <li>11:35AM-12:45PM : START OF THE INFORMAL PROGRAMME</li>
          <li>12:50PM-1:30PM  : BREAK</li>
          <li>1:35PM-4:40PM   : CONTINUATION OF THE PROGRAMME</li>
          <li>4:40PM-5:00PM   : ENDING THE PROGRAMME</li>
        </ul>
      </div>
      <div className="footer">
        <footer>
          <p>Name of the organizer : Mrs.Amber</p>
          <p>Contact  : 123456789</p>
          <p>Email    : Amber13@gmail.com</p>
        </footer>
      </div>
    </div>
  )
}

export default App