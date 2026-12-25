import { useState } from "react"


import defaultConfig from "./configs/defaultConfig"
import Board from "./Board"
import Dashboard from "./components/Dashboard"

export default App

function App(){
    const [activeBoard, setActiveBoard] = useState(null)


    return(
        // <Board
        //     boardConnections={defaultConfig.connections}
        //     boardItems={defaultConfig.items}
        // ></Board>

        <Dashboard></Dashboard>
    )
}