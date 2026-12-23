import { useEffect, useRef, useState } from "react"

import "./App.css";
import Note from "./components/Note";
import CanvasImage from "./components/Image";
import Checklist from "./components/Checklist";
import ContextMenu from "./components/ContextMenu";


export default App

function App(){

    const [position, setPosition] = useState({x: 0, y: 0, zoom: 1})
    const zoomRef = useRef(1)
    const isDragging = useRef(false)
    const lastMousePosition = useRef({x: 0, y: 0})
    const canvasRef = useRef()
    const [contextMenu, setContextMenu] = useState(null)

    const draggingNoteId = useRef(null)
    const lastNoteMousePosition = useRef({x: 0, y: 0})
    const [selectedItemId, setSelectedItemId] = useState(null)


    const [items, setItems] = useState([])

    const itemComponents = {
        note: Note,
        image: CanvasImage,
        checklist: Checklist
    }

    useEffect(() => {
        document.addEventListener("pointermove", handleMouseMove)
        document.addEventListener("pointerup", handleMouseUp)
      

        return(() => {
            document.removeEventListener("pointermove", handleMouseMove)
            document.removeEventListener("pointerup", handleMouseUp)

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
        console.log(items)
    },[items])

    useEffect(() => {
        function handleKeyDown(e){
            if(e.key === "Delete" && selectedItemId !== null){
                setItems(prev => prev.filter(item => item.id !== selectedItemId))
                setSelectedItemId(null)
            }
        }

        document.addEventListener("keydown", handleKeyDown)

        return() => {

            document.removeEventListener("keydown", handleKeyDown)
        }
        
    }, [selectedItemId])


    return(
        <div className="app">
            <div 
                className="canvas"
                ref = {canvasRef}
                onPointerDown={handleMouseDown}
                onDoubleClick={(e)  => addNote(e)}
                tabIndex={0}
                onPaste={(e) => handlePaste(e)} 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                style={{
                    backgroundPosition: `${position.x}px ${position.y}px, ${position.x}px ${position.y}px, ${position.x}px ${position.y}px`,
                    backgroundSize: `${100 * position.zoom}px ${100 * position.zoom}px, ${100 * position.zoom}px ${100 * position.zoom}px, ${100 * position.zoom}px ${100 * position.zoom}px`
                }}
                onContextMenu={e => handleContextMenu(e)}
                
                
            >
                
                {contextMenu && <ContextMenu
                    position={contextMenu}
                    onCreateNote={e => {
                        
                        addNote(e)
                        setContextMenu(null)
                    }}
                    onCreateChecklist={e => {
                        addChecklist(e)
                        setContextMenu(null)
                    }}
                    onPointerDown={e => e.stopPropagation()}
                />}
                <div 
                    className="world"
                    style={{
                        transform: `translate(${position.x}px, ${position.y}px) scale(${position.zoom})`
                    }}>
                    
                    {items.map(item => {
                        const ItemComponent = itemComponents[item.type]

                        return ItemComponent ? (

                                <ItemComponent
                                    key={item.id}
                                    item={item}
                                    onPointerDown={(e) => handleItemMouseDown(e, item.id)}
                                    isSelected={selectedItemId === item.id}
                                    zoom = {position.zoom}
                                    onResize={(id, width, height) => {
                                        setItems(prev => prev.map(item =>
                                            item.id === id
                                                ? { ...item, width, height }
                                                : item
                                            ))
                                        }}
                                    onChange={(updatedItem) => {
                                        setItems(prev => prev.map(item =>
                                            item.id === updatedItem.id ? updatedItem : item
                                        ))
                                    }}
                                    >
                                </ItemComponent>
                            
                            
                        ) : null
                    })}

                </div>
                
            </div>
        </div>
    )

    function handleContextMenu(e){
        e.preventDefault()

        const rect = canvasRef.current.getBoundingClientRect()

        const x = (e.clientX - rect.left - position.x) / position.zoom
        const y = (e.clientY - rect.top - position.y) / position.zoom
        

        setContextMenu({
            x: e.clientX,
            y: e.clientY
        })
    }
    function addChecklist(e) {
        e.stopPropagation()

        const rect = canvasRef.current.getBoundingClientRect()

        const x = (e.clientX - rect.left - position.x) / position.zoom
        const y = (e.clientY - rect.top - position.y) / position.zoom

        const checklist = {
            id: generateId(),
            type: "checklist",
            x: x,
            y: y,
            width: 300,
            height: 300,
            tasks: [""]
        }

        setItems(prev => [...prev, checklist])
    }

    function addImage(src, x, y) {
        const img = new Image()

        img.onload = () => {
            setItems(prev => [...prev, {
                id: generateId(),
                type: "image",
                src,
                x: x,
                y: y,
                width: img.naturalWidth,
                height: img.naturalHeight,
                description:""
            }])
        }

        img.src = src
    }
    function handleDragOver(e) {
        e.preventDefault()
    }

    function handleDrop(e) {
        e.preventDefault()

        const rect = canvasRef.current.getBoundingClientRect()

        const x = (e.clientX - rect.left - position.x) / position.zoom
        const y = (e.clientY - rect.top - position.y) / position.zoom

        const files = e.dataTransfer.files

        // Local image files
        if (files.length > 0) {
            for (const file of files) {
                if (!file.type.startsWith("image/")) continue

                const src = URL.createObjectURL(file)
                addImage(src, x, y)
            }
            return
        }

    // Image URL from a website
        const uri = e.dataTransfer.getData("text/uri-list")
        const html = e.dataTransfer.getData("text/html")
        const plainText = e.dataTransfer.getData("text/plain")

        let src = uri.split("\n").find(line => line && !line.startsWith("#"))

        if (!src && html) {
            const doc = new DOMParser().parseFromString(html, "text/html")
            src = doc.querySelector("img")?.src
        }

        if (!src && plainText.startsWith("http")) {
            src = plainText
        }

        if (src && /^https?:\/\//i.test(src)) {
            addImage(src, x, y)
        }
    }

    function handlePaste(e) {
        console.log("Paste event fired")

        for (const item of e.clipboardData.items) {
            if(item.type.startsWith("image/")){
                const file =  item.getAsFile()
                const src = URL.createObjectURL(file)


                const img =   new Image()

                img.onload = () => {
                    
                    const image = {
                        id: generateId(),
                        type: "image",
                        src: src,
                        x: 100,
                        y: 100,
                        width: img.naturalWidth,
                        height: img.naturalHeight
                    }
    
                    setItems(prev => [...prev, image])
                }

                img.src = src
                
            }
        }
    }

    function generateId() {
        return crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`
    }

    function addNote(e){
        e.stopPropagation()
        const rect = canvasRef.current.getBoundingClientRect()

        const x = (e.clientX - rect.left - position.x) / position.zoom
        const y = (e.clientY - rect.top - position.y) / position.zoom

        const note = {
            
            id: generateId(),
            x: x,
            y: y,
            type: "note",
            width: 300,
            height: 220,
            text:"",
            heading: ""
        }

        setItems(prev => ([
            ...prev,
            note
        ]))
    }

    function handleItemMouseDown(e, id){
        e.stopPropagation()
        
        setSelectedItemId(id)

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

        setContextMenu(null)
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