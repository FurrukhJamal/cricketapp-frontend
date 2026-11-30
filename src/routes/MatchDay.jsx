import React, { useContext } from 'react'
import NavBar from '../components/Navbar'
import "./matchDay.scss"
import AppTest from '../components/dragndroptest/AppTest'
import Starting11 from '../components/starting11/Starting11'
import MatchDaySchedule from '../components/MatchDaySchedule'
import { AuthContext } from '../context/AuthProvider'
import MatchDayMatchControlPanel from '../components/MatchDayMatchControlPanel'

function MatchDay() {
  const{matchStarted} = useContext(AuthContext)
  return (
    <>
        <NavBar/>
        <div className = "mainContainer">
            {!matchStarted && (
              <div className = "starting11sContainer"> 
                <div className = "team1Container">
                  <Starting11 teamName = "Karachi King"/>
                </div>

                <div className = "team2Container">
                  <Starting11 teamName = "Quetta Gladiators"/>
                </div>
                
              </div>
            )}
            

            {!matchStarted && (<MatchDaySchedule/>)}
            {matchStarted && (<MatchDayMatchControlPanel/>)}
            
            
            
        </div>
    </>
    
  )
}

export default MatchDay