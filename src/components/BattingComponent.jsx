import React, { useEffect, useState } from 'react'
import "./BattingComponent.scss"
import { starting11Data } from '../constants/testData/teamPlayerInfo'
import Player from '../helpers/Player'
import Button from 'react-bootstrap/Button';

function getFakeStarting11(){
  return starting11Data.slice(0,11).map((player)=>{
    return new Player(player.id, player.name)
  })
}

function getFakeBowlersList(){
  return starting11Data.slice(0,11).map((player)=>{
    if(player.playerType == "bowler" || player.playerType == "Allrounder"){
      return new Player(player.id, player.name)
    }
  })
}

function BattingComponent({battingTeam, bowlingTeam}) {
  const batTeam = getFakeStarting11() //comment when done testing with fake data for css
  const[batting, setBatting] = useState([])
  const[opponentBowlers , setOpponentBowlers] = useState(()=>getFakeBowlersList())
  
  // useEffect(()=>{
  //   (async()=>{
  //     let s = battingTeam.replace(" ", "");
  //     let response = await fetch(`http://localhost:3000/api/teams/${s.toLowerCase()}/starting11`, {
  //       method : "GET"
  //     })
  //     let result = await response.json()
  //     if(result.success){
  //       setBatting(result.starting11.slice(0,11).map((player)=>{
  //         return new Player(player.id, player.name)
  //       }))
  //     }
  //   })()
  // })      //uncomment the useEffect to work with real data
  const[battingPlayers , setBattingPlayers] = useState([])
  const[strikerBatsman, setStrikerBatsman] = useState({name : "", runs : "", balls : "", id : ""})
  const[bowlersEndBatsman, setBowlersEndBatsman] = useState({name : "", runs : "", balls : "", id : ""})
  const[currentOver, setCurrentOver] = useState([])
  const[matchOvers, setMatchOvers] = useState({overs : 0, ballsDelivered : 0})
  const[teamScore, setTeamScore] = useState(0)
  const[wickets, setWickets] = useState(0)

  // function handleCheckBoxChange(player){
  //   const isSelected = battingPlayers.includes(player.id)
  //   if(isSelected){
  //     if(battingPlayers[0] == player.id){
  //       setStrikerBatsman({name : "", runs : "", balls : "", id : ""})
  //     }
  //     else if(battingPlayers[1] == player.id){
  //       setBowlersEndBatsman({name : "", runs : "", balls : "", id : ""})
  //     }
  //     setBattingPlayers((prev)=> prev.filter((id)=> id !== player.id))
  //   }
  //   else if(battingPlayers.length < 2){
  //     // if(battingPlayers[0] == player.id && battingPlayers.length == 2){
  //     //   setStrikerBatsman({name : "", runs : "", balls : "", id : ""})
  //     // }
  //     setBattingPlayers((prev)=> [...prev, player.id])
      
  //   }
  // }

  // useEffect(()=>{
  //   if (battingPlayers.length == 1 && battingPlayers[0].id !== bowlersEndBatsman.id){
  //       let result = batTeam.filter((p)=>p.id ==battingPlayers[0])
  //       let name = result[0].name
  //       setStrikerBatsman(prev=>({...prev, name, id : battingPlayers[0], runs : 0, balls : 0 }))
  //     }

  //     if (battingPlayers.length == 2){
  //       let result = batTeam.filter((p)=>p.id ==battingPlayers[1])
  //       let name = result[0].name
  //       setBowlersEndBatsman(prev=>({...prev, name, id : battingPlayers[1], runs : 0, balls : 0 }))
  //     }

  //     console.log("Striker", strikerBatsman)
  //   console.log("bowler", bowlersEndBatsman)    
  // },[battingPlayers])


  const emptyBatsman = { name: "", runs: "", balls: "", id: "" };

function handleCheckBoxChange(player) {
  const isSelected = battingPlayers.includes(player.id);

  if (isSelected) {
    // Unchecking: Remove from battingPlayers and clear the matching end
    setBattingPlayers((prev) => prev.filter((id) => id !== player.id));

    if (strikerBatsman.id === player.id) {
      setStrikerBatsman(emptyBatsman);
    } else if (bowlersEndBatsman.id === player.id) {
      setBowlersEndBatsman(emptyBatsman);
    }
  } else if (battingPlayers.length < 2) {
    // Checking: Add to battingPlayers and fill whichever end is currently empty
    setBattingPlayers((prev) => [...prev, player.id]);

    const newBatsman = { name: player.name, id: player.id, runs: 0, balls: 0 };

    if (!strikerBatsman.id) {
      setStrikerBatsman(newBatsman);
    } else if (!bowlersEndBatsman.id) {
      setBowlersEndBatsman(newBatsman);
    }
  }
}
function updateBatsmanScoresInTheList(strikersEnd, bowlersEnd){
  batTeam.map((player)=>{
    if(player.id == strikersEnd.id || player.id == bowlersEnd.id){
      const updatedPlayer = new Player(player.id, player.name)
      updatedPlayer.runs = player.runs
      updatedPlayer.ballsFaced = player.balls
      return updatedPlayer
    }
    return player
  })
}

function scoreRuns(run){
  if(run % 2 == 0){
    //retains strike
    setStrikerBatsman(prev => ({...prev , runs : prev.runs + run, balls : prev.balls + 1}))
    
  }
  else {
    //rotating strike
    const updatedBatsman = {
      name : strikerBatsman.name,
      id : strikerBatsman.id,
      runs : strikerBatsman.runs + run,
      balls : strikerBatsman.balls + 1
    }
    setStrikerBatsman(bowlersEndBatsman)
    setBowlersEndBatsman(updatedBatsman)
    //updating scores
    setTeamScore((prev)=>prev + run)
    setMatchOvers((prev)=>({...prev , ballsDelivered : prev.ballsDelivered + 1}))
    updateBatsmanScoresInTheList(strikerBatsman, bowlersEndBatsman)
  }
}
  return (
    <div className = "battingComponentContainer">
        
        <div style = {{display : "flex", width : "100%", flexDirection : "row", justifyContent : "center"}}>
          <h1>Team Sheet</h1>
        </div>
        
        <div style = {{display : "flex", flexDirection : "row" , backgroundColor : "blue", width : "100%"}}>
          {/* div for starting 11 */}
          <div style = {{backgroundColor : "gray", display : "flex", flexDirection : "column"}}>
            
            {batTeam.map((player, index)=>{
              const isCheckeed = battingPlayers.includes(player.id)
              return(
              <div key = {player.id}>
                <label>
                  <input 
                    type="checkbox" 
                    value = {player.id} 
                    onChange = {()=>handleCheckBoxChange(player)} 
                    checked = {isCheckeed}/>
                  {player.name}
                </label>
              </div>
            )})}
            
          </div>  
          <div className = "batsmanContainer">
            <div className='strikerBowlerEndContainer'>
              <h6 style={{display : "flex", flexDirection : "column" , alignItems : "center"}}>Striker's End</h6>
              <div style = {{display : "flex", flexDirection : "row", justifyContent : "space-between"}}>
                <p data-testid = "strikersEndName">{strikerBatsman?.name || ""}</p>
                <p data-testid = "strikersEndScore">{strikerBatsman?.runs || ""} ({strikerBatsman?.balls || ""})</p>
              </div>
              
            </div>
            <div className='strikerBowlerEndContainer'>
              <h6 style = {{display : "flex", flexDirection : "column" , alignItems : "center"}}>Bowler's End</h6>
              <div style = {{display : "flex", flexDirection : "row", justifyContent : "space-between"}}>
                <p data-testid = "bowlersEndName">{bowlersEndBatsman?.name || ""}</p>
                <p data-testid = "bowlersEndScore">{bowlersEndBatsman?.runs || ""} ({bowlersEndBatsman?.balls || ""})</p>
              </div>
              
            </div>
            {/* score card */}
            <div style ={{padding : "10px", marginTop : "10px", display : "flex", flexDirection : "row", justifyContent : "space-between"}}>
              <h6 data-testid = "teamScore">Score : {teamScore}/{wickets}</h6>
              <h6 data-testid = "matchOvers">{matchOvers.overs}.{matchOvers.ballsDelivered} Overs</h6>
            </div>
          </div>

          {/* scoring div */}
          <div style = {{display : "flex", flexDirection : "column" , width : "40%" , height : "20%"}}>
            <div style = {{display : "flex", flexWrap : "wrap",flexDirection : "row", margin : "5px", backgroundColor : "yellow", width : "100%"}}>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button onClick = {()=>scoreRuns(1)} variant = "success">1 Run</Button>
              </div>
              <div style = {{marginLeft : "5px" , marginBottom : "5px"}}>
                <Button onClick = {()=>scoreRuns(2)} variant = "success">2 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">3 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">4 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">6 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "light">Dot Ball</Button>
              </div>
              
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "warning">Out</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">Wide Ball</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">Wide 2 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">Wide 3 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">Wide 4 Runs</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">No Ball</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">No 2 R</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">No 3 R</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">No 4 R</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "success">No 6 R</Button>
              </div>
              <div style = {{marginLeft : "5px", marginBottom : "5px"}}>
                <Button variant = "info">End Over</Button>
              </div>
            </div>
            {/* bowlers div */}
            <div>
              <h6>Bowlers Name</h6>
            </div>
            <div style = {{display : "flex", flexDirection : "row"}}>
              {currentOver.map((ball)=>(
              <div style = {{backgroundColor : "red", color : "white", height : "30px", width : "30px", borderRadius : "15px", display : "flex", alignItems : "center", justifyContent : "center"}}>{ball}</div>
            ))}
            </div>
            
          </div>
          {/* bowlers list div */}
          <div style = {{margin : "10px", width : "30%"}}>
            <div style = {{display : "flex", flexDirection: "column",  justifyContent : "center", alignItems : "center"}}>
              <h4>Bowlers</h4>
              {opponentBowlers.map((player)=>(
                <div>
                  <h6>{player?.name}</h6>
                </div>
              ))}
            </div>
            
          </div>
        </div>
        
        
        
        
    </div>
  )
}

export default BattingComponent