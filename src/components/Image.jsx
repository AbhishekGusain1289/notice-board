import { useEffect, useRef, useState } from "react"
import "../App.css"

export default Image

function Image({item, onPointerDown, onResize, zoom}){
    const resizing = useRef(false)
    const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0, aspectRatio: 0 })
    const [noteHeading, setNoteHeading] = useState("")

    useEffect(() => {
        function handlePointerMove(e){
            if(!resizing.current) return

            
            const dx = (e.clientX - resizeStart.current.x) / zoom
            const dy = (e.clientY - resizeStart.current.y) / zoom
            
            let newWidth = Math.max(50, resizeStart.current.width + dx)
            let newHeight = Math.max(50, resizeStart.current.height + dy)
            
            if(e.shiftKey){
                const aspectRatio = resizeStart.current.aspectRatio

                newWidth = Math.max(50, resizeStart.current.width + dx)
                newHeight = newWidth / aspectRatio
            }
            onResize(item.id, newWidth, newHeight)
        }

        function handlePointerUp(){
            resizing.current = false
        }

        document.addEventListener("pointermove", handlePointerMove)
        document.addEventListener("pointerup", handlePointerUp)

        return () => {
            document.removeEventListener("pointermove", handlePointerMove)
            document.removeEventListener("pointerup", handlePointerUp)
        }
    },[zoom, item.id, onResize])

    return (
        <>
            <div 
                className="canvasImage"
                key={item.id} 
                onPointerDown={onPointerDown}
                style={{
                        position: "absolute",
                        top: item.y,
                        left: item.x,
                        width: item.width,
                    }}
            >
                <img src={item.src} alt="" 
                    style={{
                        width: item.width,
                        height: item.height
                }}
                />
                <textarea
                    className="noteheading"
                    value = {noteHeading}
                    onDoubleClick={(e) => e.stopPropagation()}
                    onChange={(e) => setNoteHeading(e.target.value)}
                    onPointerDown={(e) => e.stopPropagation()}
                    placeholder="Description"
                    spellCheck={false}
                
                >

                </textarea>
                <div 
                    className="resizeHandle"
                    onPointerDown={handleResizeStart}>
                </div>
            </div>
        </>
    )

        function handleResizeStart(e){
        e.stopPropagation()

        resizing.current = true

        resizeStart.current = {
            x: e.clientX,
            y: e.clientY,

            width: item.width,
            height: item.height,

            aspectRatio: item.width / item.height
        }
    }
}