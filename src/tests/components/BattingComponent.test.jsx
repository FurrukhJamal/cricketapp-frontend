import {screen, render} from "@testing-library/react"
import BattingComponent from "../../components/BattingComponent"
import { AuthProvider } from "../../context/AuthProvider"
import { beforeEach } from "vitest"
import { starting11Data } from "../../constants/testData/teamPlayerInfo"
import userEvent from "@testing-library/user-event"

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

    test("selection of batsman working", async()=>{
        render(
            <AuthProvider initialUser={{
                name : "Test User",
                email : "user@ex.com",
                role : "admin"
            }}>
                <BattingComponent battingTeam={"Karachi Kings"} bowlingTeam={"Islamabad United"}/>
            </AuthProvider>
        )
        const checkbox1 = screen.getByRole("checkbox", {name : "Imad Wasim"})
        await userEvent.click(checkbox1)
        expect(checkbox1).toBeChecked()
        expect(await screen.findByTestId("strikersEndName")).toHaveTextContent("Imad Wasim")

        const checkbox2 = screen.getByRole("checkbox", {name : "Babar Azam"})
        await userEvent.click(checkbox2)
        expect(checkbox1).toBeChecked()
        expect(await screen.findByTestId("bowlersEndName")).toHaveTextContent("Babar Azam")

        await userEvent.click(checkbox1)
        await userEvent.click(checkbox2)
        expect(checkbox1).not.toBeChecked()
        expect(checkbox2).not.toBeChecked()
        expect(await screen.findByTestId("strikersEndName")).toHaveTextContent("")
        expect(await screen.findByTestId("bowlersEndName")).toHaveTextContent("")
    })

    test("scoring a single run reflects on total score, batsmans score and balls faced", async()=>{
        render(
            <AuthProvider initialUser={{
                name : "Test User",
                email : "user@ex.com",
                role : "admin"
            }}>
                <BattingComponent battingTeam={"Karachi Kings"} bowlingTeam={"Islamabad United"}/>
            </AuthProvider>
        )

        const checkbox1 = screen.getByRole("checkbox", {name : "Imad Wasim"})
        await userEvent.click(checkbox1)
        expect(checkbox1).toBeChecked()
        expect(await screen.findByTestId("strikersEndName")).toHaveTextContent("Imad Wasim")

        const checkbox2 = screen.getByRole("checkbox", {name : "Babar Azam"})
        await userEvent.click(checkbox2)
        expect(checkbox1).toBeChecked()
        expect(await screen.findByTestId("bowlersEndName")).toHaveTextContent("Babar Azam")

        const singleRunButton = screen.getByRole("button", {name : "1 Run"})
        await userEvent.click(singleRunButton)

        //testing strike rotation
        expect(await screen.findByTestId("bowlersEndName")).toHaveTextContent("Imad Wasim")
        expect(await screen.findByTestId("strikersEndName")).toHaveTextContent("Babar Azam")
        expect(await screen.findByTestId("bowlersEndScore")).toHaveTextContent("1 (1)")
        expect(await screen.findByTestId("teamScore")).toHaveTextContent("Score : 1/0")
        expect(await screen.findByTestId("matchOvers")).toHaveTextContent("0.1 Overs")
    })
})