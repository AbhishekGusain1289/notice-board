import { useEffect, useState,useRef } from "react"
import "../App.css"
import Pin from "./Pin"

export default Checklist

function Checklist({item, onPointerDown, onResize, zoom, onChange, isSelected}){

    const [tasks, setTasks] = useState([""])
    const resizing = useRef(false)
    const resizeStart = useRef({x: 0, y: 0, width: 0, height: 0})
    const taskRefs = useRef([])
    const [focusIndex, setFocusIndex] = useState(null)

    useEffect(() => {
        function handlePointerMove(e){

            if(!resizing.current) return
            
            const dx = (e.clientX - resizeStart.current.x) / zoom
            const dy = (e.clientY - resizeStart.current.y) / zoom
            
            let newWidth = Math.max(50, resizeStart.current.width + dx)
            let newHeight = Math.max(50, resizeStart.current.height + dy)
            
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
    useEffect(() => {
        if (focusIndex === null) return

        taskRefs.current[focusIndex]?.focus()
        setFocusIndex(null)
    }, [focusIndex, tasks])


    return(
        <>
            <div 
                className={`checklistBackground ${isSelected ? "selected" : ""}`}
                onDoubleClick={(e) => e.stopPropagation()} 
                onPointerDown={onPointerDown}
                style={{
                    position: "absolute",
                    left: item.x,
                    top: item.y,
                    width: item.width
                }}
                
            >
                <Pin
                    item = {item}
                />
                <input 
                    type="text" 
                    placeholder="Checklist" 
                    className="checkListHeading" 
                    value={item.heading} 
                    onPointerDown={e => e.stopPropagation()}
                    onChange={e =>
                        onChange({
                            ...item,
                            heading: e.target.value
                        })
                    }
                />
                {item.tasks.map((task, index) => (
                    <div key={index}>

                        <div className="checkListItem" >
                            <input 
                                type="checkbox" 
                                id = "check1"
                                className="checkbox"
                                onPointerDown={(e) => e.stopPropagation()}
                                checked = {task.checked}
                                onChange={e => {
                                    const updatedTasks = [...item.tasks]
                                    updatedTasks[index] = {
                                        ...updatedTasks[index],
                                        checked: e.target.checked
                                    }
                                    onChange({ ...item, tasks: updatedTasks })
                                }}
                                
                                />
                            <input
                                value={task.text}
                                type="text" 
                                className="checkListText"
                                placeholder="Add Task"
                                onChange={e =>{
                                    const updatedTasks = [...item.tasks]
                                    updatedTasks[index] = {
                                        ...updatedTasks[index],
                                        text: e.target.value
                                    }
                                    onChange({ ...item, tasks: updatedTasks })
                                }}
                                onKeyDown={(e) =>{
                                    if(e.key === "Enter"){
                                        e.preventDefault()
                                        addTask(index)
                                    }
                                }}
                                ref={el => taskRefs.current[index] = el}
                                onPointerDown={(e) => e.stopPropagation()}
                                
                                />
                            <button
                                onPointerDown={(e) => e.stopPropagation()}
                                className="removeButton"
                                onClick={() => removeTask(index)}
                            >✖</button>
                        </div>
                        <hr />
                    </div>
                    
                ))}
            <div 
                className="resizeHandle"
                onPointerDown={handleResizeStart}>
            </div>
            </div>
        </>
    )

    function addTask(index){
        
        const updatedTasks = [...item.tasks]
        updatedTasks.splice(index + 1, 0, {
            text: "",
            checked: false
        })
        
        
        setFocusIndex(index + 1)
        onChange({ ...item, tasks: updatedTasks })

    }
    function removeTask(index){
        if(item.tasks.length <= 1) return

        const updatedTasks = item.tasks.filter((_, i) => i !== index)
        onChange({ ...item, tasks: updatedTasks })
    }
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