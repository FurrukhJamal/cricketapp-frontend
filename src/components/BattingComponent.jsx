import React, { useEffect, useState } from 'react'
import "./BattingComponent.scss"
import { starting11Data } from '../constants/testData/teamPlayerInfo'
import Player from '../helpers/Player'

function getFakeStarting11(){
  return starting11Data.slice(0,11).map((player)=>{
    return new Player(player.id, player.name)
  })
}

function BattingComponent({battingTeam, bowlingTeam}) {
  const batTeam = getFakeStarting11() //comment when done testing with fake data for css
  const[batting, setBatting] = useState([])
  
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


  function handleCheckBoxChange(player){
    const isSelected = battingPlayers.includes(player.id)
    if(isSelected){
      setBattingPlayers((prev)=> prev.filter((id)=> id !== player.id))
    }
    else if(battingPlayers.length < 2){
      setBattingPlayers((prev)=> [...prev, player.id])
      
    }
  }

  useEffect(()=>{
    if (battingPlayers.length == 1){
        let result = batTeam.filter((p)=>p.id ==battingPlayers[0])
        let name = result[0].name
        setStrikerBatsman(prev=>({...prev, name, id : battingPlayers[0], runs : 0, balls : 0 }))
      }

      if (battingPlayers.length == 2){
        let result = batTeam.filter((p)=>p.id ==battingPlayers[1])
        let name = result[0].name
        setBowlersEndBatsman(prev=>({...prev, name, id : battingPlayers[1], runs : 0, balls : 0 }))
      }
  },[battingPlayers])

  return (
    <div className = "battingComponentContainer">
        <div style = {{display : "flex", width : "100%", flexDirection : "row", justifyContent : "center"}}>
          <h1>Team Sheet</h1>
        </div>
        
        <div style = {{display : "flex", flexDirection : "row" , backgroundColor : "blue", width : "100%"}}>
          {/* div for starting 11 */}
          <div style = {{backgroundColor : "gray", display : "flex", flexDirection : "column"}}>
            
            {batTeam.map((player)=>{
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
                <p>{strikerBatsman?.name || ""}</p>
                <p>16 (4)</p>
              </div>
              
            </div>
            <div className='strikerBowlerEndContainer'>
              <h6 style = {{display : "flex", flexDirection : "column" , alignItems : "center"}}>Bowler's End</h6>
              <div style = {{display : "flex", flexDirection : "row", justifyContent : "space-between"}}>
                <p>{bowlersEndBatsman?.name || ""}</p>
                <p>4 (10)</p>
              </div>
              
            </div>
          </div>
        </div>
        
        
        
        
    </div>
  )
}

export default BattingComponent