
export default Dashboard


import "../App.css"
import thread from "../../public/logo/thread.svg"

function Dashboard(){

    return(
        // <div>

            <div className="dashboard">
                <div className="navbar">

                    <img src="../../public/logo/thread.png" alt="" className="navbar-thread"/>
                    
                    <div className="navbar-name">
                        Tether
                    </div>

                    <div className="navbar-login">
                        abhiAbhishek
                    </div>

                </div>
                
                <div className="newBoard-wrapper">

                    <div className="newBoard">

                        + New Board

                    </div>
                </div>
            </div>
        // {/* </div> */}
    )
}