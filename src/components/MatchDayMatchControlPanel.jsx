import React, {useState} from 'react'
import "./MatchDayMatchControlPanel.scss"
import { Button } from 'react-bootstrap'
import BattingComponent from './BattingComponent'

function MatchDayMatchControlPanel({team1, team2}) {
  const[battingTeamSelected, setBattingTeamSelected] = useState(false)
  const[battingTeam, setBattingTeam] = useState("")
  const[bowlingTeam, setBowlingTeam] = useState("")
  const[battingTeamSelectionMade, setBattingTeamSelectionMade] = useState(false)
  
  function handleBattingTeamChange(event){
    if(battingTeamSelectionMade == true){
      setBattingTeamSelectionMade(false)
    }
    setBattingTeam(event.target.value)
    if(event.target.value == team1){
      setBowlingTeam(team2)
    }
    else{
      setBowlingTeam(team1)
    }
    setBattingTeamSelectionMade(true)
  }

  function handleBattingTeamSelectionCancel(){
    setBattingTeamSelectionMade(false)
  }

  function handleBattingTeamSelectionConfirm(){
    setBattingTeamSelectionMade(false)
    setBattingTeamSelected(true)
  }
  
  return (
    <div className='matchDayMatchControlPanel-conatiner'>
        <h1>Match Control Panel</h1>
        {!battingTeamSelected && (
          <>
            <div>
              <select name="BattingSelect" value = {battingTeam} onChange={handleBattingTeamChange}>
                <option value = "" disabled>Select Batting Team</option>
                <option data-testid = "team1" value = {team1}>{team1}</option>
                <option data-testid = "team2" value = {team2}>{team2}</option>
              </select>
            </div>
            {battingTeamSelectionMade && (
              <div style = {{marginTop : 20, width : "100%", display : "flex", flexDirection : "column", alignItems : "center"}}>
                <p>Are You Sure You Want To Select This Team?</p>
                <div style = {{ borderRadius : 5, padding : 5 ,width : "15%", display : "flex", flexDirection : "row", justifyContent : "space-between", backgroundColor : "gray"}}>
                  <Button onClick = {handleBattingTeamSelectionConfirm} variant = "primary">Confirm</Button>
                  <Button onClick = {handleBattingTeamSelectionCancel} variant = "light">Cancel</Button>
                </div>
              </div>
            )}
            
          </>
        )}

        {/* div to appear after batting team is selected */}
        {battingTeamSelected && (<BattingComponent battingTeam = {battingTeam} bowlingTeam = {bowlingTeam}/>)}
    </div>
  )
}

export default MatchDayMatchControlPanel