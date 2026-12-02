import React, { useContext, useEffect, useState } from 'react'
import "./MatchDaySchedule.scss"
import { matchdaySchedule } from '../constants/testData/schedule' //comment when done testing with fake data
import Button from 'react-bootstrap/Button'
import { AuthContext } from '../context/AuthProvider'

function MatchDaySchedule() {
  const[matchToday, setMatchToday] = useState(false)
  const[sortedSchedule, setSortedSchedule] = useState([])
  const {setMatchStarted, setMatchDayTeam1, setMatchDayTeam2} = useContext(AuthContext)
    
    // useEffect(()=>{
    //     (async()=>{
    //         let response = await fetch(`http://localhost:3000/api/schedule/`, {
    //             method : "GET"
    //         })
    //         let result = await response.json()
    //         if(result.success){
    //             const today = new Date()
    //             let todayMatch = result.schedule.find((match)=>
    //                 match.date.getDate() === today.getDate() &&
    //                 match.date.getMonth() === today.getMonth() &&
    //                 match.date.getFullYear() === today.getFullYear()
    //             )

    //             setMatchToday(todayMatch)
    //         }
    //     })()
    // }, [])    //uncomment the useeffect when done testing with fake data

    useEffect(()=>{
        
        let s = [...matchdaySchedule].sort((a, b)=> a.date - b.date)
        console.log("s : ", s)
        setSortedSchedule(s)
        //set teams name for the match to be used by outer component
        setMatchDayTeam1(s[0].teams[0].name)
        setMatchDayTeam2(s[0].teams[1].name)
        setMatchToday(true)
    }, []) //comment out this useEffect when done testing using fake data

    function handleMatchStart(){
        setMatchStarted(true)
    }
  
    return (
        <div className = "matchDayScheduleContainer">
            {!matchToday && (
                <div>
                    <p>There is no match today</p>
                </div>
            )}

            {matchToday && (
                <div className = "todaysMatchContainer">
                    <h1>Today's Match</h1>
                    {/* <div style ={{display : "flex", flexDirection : "row", justifyContent : "center"}}>
                        <div style ={{display : "flex", flexDirection : "column"}}>
                            <h3 data-testid = "todaysMatchTeam1">{sortedSchedule[0].teams[0].name}</h3>
                        </div>
                        <div style ={{display : "flex", flexDirection : "column"}}>
                            <h3 data-testid = "todaysMatchTeam2">{sortedSchedule[0].teams[1].name}</h3>
                        </div>
                    </div> */}

                    <div  className='fixtureContainer'>
                        <div data-testid = "matchday-team1" className = "fixtureTeamContainer">
                            <div >
                                <img src={sortedSchedule[0].teams[0].logo} alt="" />
                            </div>
                            <h4>{sortedSchedule[0].teams[0].name}</h4>
                        </div>
                        <h2>VS</h2>

                        <div data-testid = "matchday-team2" className = "fixtureTeamContainer">
                            <div >
                                <img src={sortedSchedule[0].teams[1].logo} alt="" />
                            </div>
                            <h4>{sortedSchedule[0].teams[1].name}</h4>
                        </div>
                        
                    </div>

                    <div style = {{display : "flex", justifyContent : "center", margin : 10}}>
                        <Button onClick = {handleMatchStart} variant="primary">Start Match</Button>
                    </div>
                    
                </div>
            )}
        </div>
    )
}

export default MatchDaySchedule