import { beforeEach } from "vitest"
import Player from "../../helpers/Player"

describe("Player class tests", ()=>{
    let player 
    beforeEach(()=>{
        player = new Player("kk1", "Baber Azam")
    }    
    )
    test("player instance is initializing correctly", ()=>{
        expect(player.id).toBe("kk1")
        expect(player.name).toBe("Baber Azam")
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
    })

    test("scoring a single increases players run and ball scored", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.scoreASingle()
        expect(player.runs).toBe(1)
        expect(player.ballsFaced).toBe(1)
    })

    test("a dot ball increases the balls faced only", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.dotBall()
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(1)
    })

    test("a double increases the score by 2 and ball faced by one", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.scoreADouble()
        expect(player.runs).toBe(2)
        expect(player.ballsFaced).toBe(1)
    })

    test("a three runs increases the score by 3 and ball faced by one", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.runThree()
        expect(player.runs).toBe(3)
        expect(player.ballsFaced).toBe(1)
    })

    test("a four increases the score by 4 and ball faced by one", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.scoreAFour()
        expect(player.runs).toBe(4)
        expect(player.ballsFaced).toBe(1)
    })

    test("a six increases the score by 6 and ball faced by one", ()=>{
        expect(player.runs).toBe(0)
        expect(player.ballsFaced).toBe(0)
        player.scoreASix()
        expect(player.runs).toBe(6)
        expect(player.ballsFaced).toBe(1)
    })
})