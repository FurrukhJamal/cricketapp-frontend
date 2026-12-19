import {screen, render} from "@testing-library/react"
import BattingComponent from "../../components/BattingComponent"
import { AuthProvider } from "../../context/AuthProvider"
import { beforeEach } from "vitest"
import { starting11Data } from "../../constants/testData/teamPlayerInfo"

describe("Batting Component tests", ()=>{
    afterEach(()=>{
        vi.unstubAllGlobals()
    })

    beforeEach(()=>{
        vi.stubGlobal("fetch", vi.fn((url, options)=>{
            if(url == "http://localhost:3000/api/teams/karachikings/starting11" && options.method == "GET"){
                return Promise.resolve({
                    ok : true,
                    json : vi.fn().mockResolvedValue({
                        success : true,
                        starting11 : starting11Data
                    })
                })
            }
        }))
    })
    
    // test("initial test", async()=>{
    //     render(
    //         <AuthProvider initialUser={{
    //             name : "Test User",
    //             email : "user@ex.com",
    //             role : "admin"
    //         }}>
    //             <BattingComponent battingTeam={"Karachi Kings"} bowlingTeam={"Islamabad United"}/>
    //         </AuthProvider>)
    //     expect(await screen.findByText(/team sheet/i)).toBeInTheDocument()
    //     expect(fetch).toHaveBeenCalledTimes(1)
    //     expect(fetch).toHaveBeenCalledWith("http://localhost:3000/api/teams/karachikings/starting11", expect.objectContaining({
    //         method : "GET"
    //     }))
    // })
})