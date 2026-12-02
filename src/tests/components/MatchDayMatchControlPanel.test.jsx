import {screen, render} from "@testing-library/react"
import { AuthProvider } from "../../context/AuthProvider"
import MatchDayMatchControlPanel from "../../components/MatchDayMatchControlPanel"
import userEvent from "@testing-library/user-event"

describe("tests for match day control panel", ()=>{
    afterEach(()=>{
        vi.unstubAllGlobals()
    })

    test("initial test", async()=>{
        render(
            <AuthProvider initialUser={{
                name : "Test User",
                email : "user@ex.com",
                role : "admin"
            }}
            >
                <MatchDayMatchControlPanel team1 = "Karachi Kings" team2 = "Islamabad United"/>
            </AuthProvider>
        )

        expect(await screen.findByText("Match Control Panel")).toBeInTheDocument()
        expect(screen.getByTestId("team1")).toHaveValue("Karachi Kings")
        expect(screen.getByTestId("team2")).toHaveValue("Islamabad United")
    })

    test("Changing the batting team shows a confirmation message box, pressing Cancel, canels it, pressing confirm loads a new component", async()=>{
        render(
            <AuthProvider initialUser={{
                name : "Test User",
                email : "user@ex.com",
                role : "admin"
            }}
            >
                <MatchDayMatchControlPanel team1 = "Karachi Kings" team2 = "Islamabad United"/>
            </AuthProvider>
        )

        let battingTeamSelection = screen.getByRole("combobox")
        await userEvent.selectOptions(battingTeamSelection, "Karachi Kings")
        expect(await screen.findByRole("button", {name : "Confirm"})).toBeInTheDocument()
        expect(await screen.findByRole("button", {name : "Cancel"})).toBeInTheDocument()

        let cancelButton = await screen.findByRole("button", {name : "Cancel"})
        await userEvent.click(cancelButton)
        expect(screen.queryByRole("button", {name : "Cancel"})).not.toBeInTheDocument()

        battingTeamSelection = screen.getByRole("combobox")
        await userEvent.selectOptions(battingTeamSelection, "Karachi Kings")
        let confirmButton = await screen.findByRole("button", {name : "Confirm"})
        await userEvent.click(confirmButton)
        expect(screen.queryByRole("combobox")).not.toBeInTheDocument()
        expect(await screen.findByText(/team sheet/i)).toBeInTheDocument()

    })
})