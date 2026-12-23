

import "../App.css"

export default Pin

function Pin({item}){


    return(

        <div
            className="pin"
            style={{
                position:"absolute",
            }}
            onDoubleClick={e => e.stopPropagation()}
            onPointerDown={e => e.stopPropagation()}
        >

        </div>
    )
}