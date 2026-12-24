import { useEffect, useRef, useState } from "react"

import "../App.css";
import Pin from "./Pin"


export default Note


function Note({item, onPointerDown, onChange, onResize, isSelected}){
    const [noteText, setNoteText] = useState("")
    const [noteHeading, setNoteHeading] = useState("")

    const [size, setSize] = useState({ width: 300, height: 220 })
    const resizing = useRef(false)
    const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 })

    useEffect(() => {
        function handlePointerMover(e){
            if(!resizing.current) return

            const dx = e.clientX - resizeStart.current.x
            const dy = e.clientY - resizeStart.current.y

            onResize(item.id,
                Math.max(220, resizeStart.current.width + dx),
                Math.max(220, resizeStart.current.height + dy),
            )
        }

        function handlePointerUp(){
            resizing.current = false
        }

        document.addEventListener("pointermove", handlePointerMover)
        document.addEventListener("pointerup", handlePointerUp)

        return () => {
            document.removeEventListener("pointermove", handlePointerMover)
            document.removeEventListener("pointerup", handlePointerUp)
        }
    }, [item.id, onResize])


    return(
        <div
            className={`note ${isSelected ? "selected" : ""}`}
            style={{
                top: item.y,
                left: item.x,
                width: item.width,
                height: item.height
            }}
            onPointerDown={onPointerDown}
            onDoubleClick={(e) => e.stopPropagation()}
            
        >
            <Pin
                key={item.key}
                item = {item}
            />
            <input
                type="text"
                className="noteHeading"
                value = {item.heading}
                onChange={(e) => {
                    onChange({
                        ...item,
                        heading: e.target.value
                    })
                }}
                onPointerDown={(e) => e.stopPropagation()}
                placeholder="Heading"
                spellCheck={false}
                
            />

            
            <textarea
                value={item.text}
                onChange={(e) => {
                    onChange({
                        ...item,
                        text: e.target.value
                    })
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="noteText"
                placeholder="Notes"
                spellCheck={false}
            >
            </textarea>

            <div 
                className="resizeHandle"
                onPointerDown={handleResizeStart}
            ></div>

        </div>
    )

    


    function handleResizeStart(e){
        e.stopPropagation()

        resizing.current = true

        resizeStart.current = {
            x: e.clientX,
            y: e.clientY,

            width: item.width,
            height: item.height
        }
    }
}