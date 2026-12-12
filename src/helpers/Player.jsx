class Player{
    constructor(id, name){
        this.id = id
        this.name = name
        this.runs = 0
        this.fours = 0
        this.sixes = 0
        this.ballsFaced = 0
    }
    scoreASingle(){
        this.runs++
        this.ballsFaced++
    }

    dotBall(){
        this.ballsFaced++
    }

    scoreADouble(){
        this.ballsFaced++
        this.runs += 2
    }

    runThree(){
        this.ballsFaced++
        this.runs += 3
    }

    scoreAFour(){
        this.ballsFaced++
        this.runs += 4
        
    }

    scoreASix(){
        this.ballsFaced++
        this.runs += 6
    }
}

export default Player