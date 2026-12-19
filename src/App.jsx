import { useEffect, useRef, useState } from "react"

import "./App.css";
import Note from "./components/Note";

export default App

function App(){

    const [position, setPosition] = useState({x: 0, y: 0, zoom: 1})
    const zoomRef = useRef(1)
    const isDragging = useRef(false)
    const lastMousePosition = useRef({x: 0, y: 0})
    const canvasRef = useRef()

    const draggingNoteId = useRef(null)
    const lastNoteMousePosition = useRef({x: 0, y: 0})
    const [selectedNoteId, setSelectedNoteId] = useState(null)
    // const [notePosition, setNotePosition] = useState({
    //     x: 300,
    //     y: 200
    // })



    const [items, setItems] = useState([])

    useEffect(() => {
        document.addEventListener("mousemove", handleMouseMove)
        document.addEventListener("mouseup", handleMouseUp)
      

        return(() => {
            document.removeEventListener("mousemove", handleMouseMove)
            document.removeEventListener("mouseup", handleMouseUp)

        })
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        canvas.addEventListener("wheel",handleWheel, {passive: false})

        return (() => {
            canvas.removeEventListener("wheel",handleWheel)
        })
    }, [])

    useEffect(() => {
        zoomRef.current = position.zoom
    }, [position.zoom])

    useEffect(() => {
        function handleKeyDown(e){
            if(e.key === "Delete" && selectedNoteId !== null){
                setItems(prev => prev.filter(item => item.id !== selectedNoteId))
                setSelectedNoteId(null)
            }
        }

        document.addEventListener("keydown", handleKeyDown)

        return() => {

            document.removeEventListener("keydown", handleKeyDown)
        }
        
    }, [selectedNoteId])


    return(
        <div className="app">
            <div 
                className="canvas"
                ref = {canvasRef}
                onMouseDown={handleMouseDown}
                onDoubleClick={(e)  => addNote(e)}
                
            >
                <div 
                    className="world"
                    style={{
                        transform: `translate(${position.x}px, ${position.y}px) scale(${position.zoom})`
                    }}
                    

                >
                    {/* <Note
                        notePosition = {notePosition}
                        onMouseDown={handleNoteMouseDown}
                    ></Note> */}

                    {items.map((item) => {
                        return (

                            <Note
                            key={item.id}
                            note={item}
                            onMouseDown={(e) => handleNoteMouseDown(e, item.id)}
                            ></Note>
                        )
                    })}

                </div>
                
            </div>
        </div>
    )

    function addNote(e){
        e.stopPropagation()
        const rect = canvasRef.current.getBoundingClientRect()

        const x = (e.clientX - rect.left - position.x) / position.zoom
        const y = (e.clientY - rect.top - position.y) / position.zoom

        const note = {
            
            id: crypto.randomUUID(),
            x: x,
            y: y,
            type: "note"
        }

        setItems(prev => ([
            ...prev,
            note
        ]))
    }

    function handleNoteMouseDown(e, id){
        e.stopPropagation()
        
        setSelectedNoteId(id)
        console.log(id)

        draggingNoteId.current = id

        lastNoteMousePosition.current.x = e.clientX
        lastNoteMousePosition.current.y = e.clientY
    }

    function handleMouseUp(){
        isDragging.current = false
        draggingNoteId.current = null
    }

    function handleMouseDown(e){
        isDragging.current = true

        lastMousePosition.current = {
            x: e.clientX,
            y: e.clientY
        }
    }

    function handleMouseMove(e){

        if(draggingNoteId.current !== null){

            const dx = e.clientX - lastNoteMousePosition.current.x
            const dy = e.clientY - lastNoteMousePosition.current.y
            
            setItems(prev => prev.map(item => 
                item.id == draggingNoteId.current
                ? {
                    ...item,
                    x: item.x + dx / zoomRef.current,
                    y: item.y + dy / zoomRef.current
                } : item
            ))

            lastNoteMousePosition.current = {
                x: e.clientX,
                y: e.clientY
            }
        }

        if(isDragging.current){

            
            const dx = e.clientX - lastMousePosition.current.x
            const dy = e.clientY - lastMousePosition.current.y
            
            setPosition(prev => ({
                ...prev,
                x: prev.x + dx,
                y: prev.y + dy
            }))

            lastMousePosition.current = {
                x: e.clientX,
                y: e.clientY
            }
        }
        
    }
    function handleWheel(e){
        e.preventDefault()

        const rect = canvasRef.current.getBoundingClientRect()

        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        
        setPosition(prev => {
            const worldX = (mouseX - prev.x) / prev.zoom
            const worldY = (mouseY - prev.y) / prev.zoom
    
            const newZoom = Math.min(Math.max(0.2, prev.zoom - e.deltaY * 0.005), 3)
    
            const newX = mouseX - worldX * newZoom
            const newY = mouseY - worldY * newZoom

            

            return {
                ...prev,
                x: newX,
                y: newY,
                zoom: newZoom
            }
        })
    }
}