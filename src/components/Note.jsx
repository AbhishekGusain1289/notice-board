import { useEffect, useRef, useState } from "react"

import "../App.css";


export default Note


function Note({note, onMouseDown}){
    const [noteText, setNoteText] = useState("Add text")
    const [noteHeading, setNoteHeading] = useState("Heading")

    const headingMeasureRef = useRef(null)
    const textMeasureRef = useRef(null)
    const [noteWidth, setNoteWidth] = useState(300)


    useEffect(() => {
        const headingWidth = headingMeasureRef.current.scrollWidth
        const textWidth = textMeasureRef.current.scrollWidth

        const contentWidth = Math.max(headingWidth, textWidth)

        setNoteWidth(Math.min(Math.max(contentWidth + 40, 220), 500))
    }, [noteHeading, noteText])

    return(
        <div
            className="note"
            style={{
                top: note.y,
                left: note.x,
                width: noteWidth
            }}
            onMouseDown={onMouseDown}
            onDoubleClick={(e) => e.stopPropagation()}
            
        >
            <textarea
                className="noteHeading"
                value = {noteHeading}
                onChange={(e) => setNoteHeading(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
            >

            </textarea>
            <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onMouseDown={(e) => e.stopPropagation()}
                className="noteText"
            >

            </textarea>
                <span ref={headingMeasureRef} className="noteMeasure">
                    {noteHeading || " "}
                </span>

                <span ref={textMeasureRef} className="noteMeasure">
                    {noteText || " "}
                </span>

        </div>
    )
}