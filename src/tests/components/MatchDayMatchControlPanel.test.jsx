import {screen, render} from "@testing-library/react"
import { AuthProvider } from "../../context/AuthProvider"
import MatchDayMatchControlPanel from "../../components/MatchDayMatchControlPanel"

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
                <MatchDayMatchControlPanel/>
            </AuthProvider>
        )

        expect(await screen.findByText("Match Control Panel")).toBeInTheDocument()
    })
})