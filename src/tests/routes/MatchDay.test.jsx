import {screen, render} from "@testing-library/react"
import { beforeEach } from "vitest"
import { matchdaySchedule } from "../../constants/testData/schedule"
import { AuthProvider } from "../../context/AuthProvider"
import { starting11Data } from "../../constants/testData/teamPlayerInfo"
import MatchDay from "../../routes/MatchDay"
import userEvent from "@testing-library/user-event"

describe("Tests for the route MatchDay", ()=>{
    afterEach(()=>{
        vi.unstubAllGlobals()
    })
    beforeEach(()=>{
        vi.stubGlobal("fetch", vi.fn((url, options)=>{
            if(url == "http://localhost:3000/api/schedule/" && options.method == "GET"){
                return Promise.resolve({
                            ok : true,
                            json : vi.fn().mockResolvedValue({
                                success : true,
                                schedule : matchdaySchedule
                            })
                        })
                    
            }
            else if((url == "http://localhost:3000/api/teams/karachikings/starting11" || url == "http://localhost:3000/api/teams/quettagladiators/starting11") && options.method == "GET"){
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

    test("when the Start Match button is clicked a new match control panel appears", async()=>{
        render(
            <AuthProvider initialUser = {{
                name : "Test User",
                email : "us@ex.com",
                role : "admin"
            }}
            >
                <MatchDay/>
            </AuthProvider>
        )
        
        let startMatchButton = await screen.findByRole("button", {name : "Start Match"})
        await userEvent.click(startMatchButton)
        expect(screen.queryByRole("button", {name : "Start Match"})).toBeNull()
        expect(await screen.findByText("Match Control Panel")).toBeInTheDocument()
        expect(screen.queryAllByText("/Starting 11/")).toHaveLength(0)
    })
})