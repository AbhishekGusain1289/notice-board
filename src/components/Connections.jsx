import { Fragment } from "react"



export default function Connections({ connections, items, draftConnection, onSelectConnection, selectedConnectionId }) {

    const lines = connections.map(connection => {
        const from = getPinPosition(connection.from)
        const to = getPinPosition(connection.to)

        if(!from || !to) return null

        return {id: connection.id, from, to}
    })
    function getPinPosition(itemId){
        const item = items.find(item => item.id === itemId)

        if (!item) return null

        const width = item.type === "checklist"
            ? Math.max(item.width, 300)
            : item.width + (item.type === "image" ? 24 : 0)

        return {
            x: item.x + width / 2,
            y: item.y + 13
        }

    }

    return (
        <svg 
            className="connections-layer"
            // style={{ border: "2px solid red" }}
        >
            <defs>
                <filter id="line-shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow
                        dx="1"
                        dy="2"
                        stdDeviation="2"
                        floodColor="black"
                        floodOpacity="0.4"
                    />
                </filter>
            </defs>
            {lines.map(line => line && (
                <Fragment key={line.id}>


                    <line
                        
                        x1={line.from.x}
                        y1={line.from.y}
                        x2={line.to.x}
                        y2={line.to.y}
                        stroke="transparent"
                        strokeWidth="16"
                        onClick={e => {
                            e.stopPropagation()
                            onSelectConnection(line.id)
                        }}
                        onPointerDown={e => e.stopPropagation()}
                        
                        />
                    <line
                        
                        x1={line.from.x}
                        y1={line.from.y}
                        x2={line.to.x}
                        y2={line.to.y}
                        stroke="rgb(200, 0, 0)"
                        strokeWidth={line.id === selectedConnectionId ? "4" : "2"}
                        filter="url(#line-shadow)"
                        pointerEvents="none"
                        
                            
                    />
                    
                </Fragment>
                
            ))}
            {draftConnection && (
                <line
                    x1={draftConnection.from.x}
                    y1={draftConnection.from.y}
                    x2={draftConnection.to.x}
                    y2={draftConnection.to.y}
                    stroke="rgba(200, 0, 0, 0.7)"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                />
            )}
        </svg>
    )
}