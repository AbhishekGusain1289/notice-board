

    import "../App.css"

    export default Pin

    function Pin({item}){


        return(

            <div
                className="pin"
                data-item-id={item.id}

                // onDoubleClick={e => e.stopPropagation()}
                // onPointerDown={e => e.stopPropagation()}
            >

            </div>
        )
    }