import { useState } from "react"


import "../App.css"


export default ContextMenu

function ContextMenu({position, onCreateNote, onCreateChecklist, onPointerDown}){

    const contextItems= [["Create Note", onCreateNote], ["Create Checklist", onCreateChecklist]]


    console.log("hello")
    return(
        <div
            style={{
                position: "absolute",
                top: position.y,
                left: position.x

            }}
            className="contextMenu"
            onPointerDown={onPointerDown}
        >
            {contextItems.map((item, index) => {
                return(
                    <div
                        key={index}
                    >
                    <button onClick={item[1]}>{item[0]}</button><br />
                    <hr />
                    </div>
                )
            })}
        </div>
    )
}