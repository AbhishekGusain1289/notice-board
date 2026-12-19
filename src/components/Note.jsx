import { useEffect, useRef, useState } from "react"

import "../App.css";


export default Note


function Note({note, onPointerDown}){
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

            setSize({
                width: Math.max(220, resizeStart.current.width + dx),
                height: Math.max(200, resizeStart.current.height + dy)
            })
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
    }, [])


    return(
        <div
            className="note"
            style={{
                top: note.y,
                left: note.x,
                width: size.width,
                height: size.height
            }}
            onPointerDown={onPointerDown}
            onDoubleClick={(e) => e.stopPropagation()}
            
        >
            <textarea
                className="noteHeading"
                value = {noteHeading}
                onChange={(e) => setNoteHeading(e.target.value)}
                onPointerDown={(e) => e.stopPropagation()}
                placeholder="Heading"
                spellCheck={false}
                
            >

            </textarea>
            <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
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

            width: size.width,
            height: size.height
        }
    }
}