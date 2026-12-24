const defaultConfig = {
    items: [
    {
        "id": "ed12d8ae-386f-4714-96a7-5b84e701447e",
        "x": 668.097233621253,
        "y": 326.422747551365,
        "type": "note",
        "width": 286.4000244140625,
        "height": 290.3999328613281,
        "text": "Welcome to Notice Bored.",
        "heading": "~Hi~!!!"
    },
    {
        "id": "46153a26-d2e1-4418-bf9d-bf88f04041ef",
        "x": 210.82883295328497,
        "y": 110.7940711082492,
        "type": "note",
        "width": 407.20001220703125,
        "height": 255.20001220703125,
        "text": "By Double Clicking",
        "heading": "Create Notes"
    },
    {
        "id": "c961fb98-2819-4d29-bf78-588fc389a1a9",
        "type": "checklist",
        "x": 1035.586577071602,
        "y": 37.43075173074427,
        "width": 204.888916015625,
        "height": 283.1111314561632,
        "heading": "Lists",
        "tasks": [
            {
                "text": "You can ",
                "checked": true
            },
            {
                "text": "also add",
                "checked": false
            },
            {
                "text": "Checklists",
                "checked": false
            },
            {
                "text": "with right click",
                "checked": true
            }
        ]
    },
    {
        "id": "d27b362b-a32f-44af-a1a2-c471054ad914",
        "x": 1260.1638734818896,
        "y": 308.57689849088877,
        "type": "note",
        "width": 300,
        "height": 220,
        "text": "Drag pins from one to another to connect them with threads",
        "heading": "Threads"
    },
    {
        "id": "c9b1a498-916d-4f53-8e97-841cadbf6300",
        "type": "image",
        "src": "https://images.unsplash.com/photo-1797640018620-4f477d239fe9?q=80&w=1096&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        "x": 94.6421596935441,
        "y": 312.52685727660196,
        "width": 380.24987102231273,
        "height": 277.5824058462883,
        "description": "Drag or Paste Images"
    },
    {
        "id": "448a6d15-5133-42fd-a8f0-810aa8ffba08",
        "type": "checklist",
        "x": 1025.8685459974563,
        "y": 467.0323758309019,
        "width": 373.7778049045139,
        "height": 230.66670735677081,
        "heading": "Socials",
        "tasks": [
            {
                "checked": true,
                "text": "abhishek-gusain.site"
            },
            {
                "text": "github.com/AbhishekGusain1289",
                "checked": false
            },
            {
                "text": "abhishekgusain798@gmail.com",
                "checked": true
            }
        ]
    }
],
    connections: [
    {
        "id": "6734539b-313c-480d-8c73-eb7e2fe774f3",
        "from": "46153a26-d2e1-4418-bf9d-bf88f04041ef",
        "to": "ed12d8ae-386f-4714-96a7-5b84e701447e"
    },
    {
        "id": "e1d0a169-d3a2-4336-895b-0143d8e0ea11",
        "from": "ed12d8ae-386f-4714-96a7-5b84e701447e",
        "to": "c961fb98-2819-4d29-bf78-588fc389a1a9"
    },
    {
        "id": "c0370258-babf-4d88-9059-bbc55d007a70",
        "from": "d27b362b-a32f-44af-a1a2-c471054ad914",
        "to": "c961fb98-2819-4d29-bf78-588fc389a1a9"
    },
    {
        "id": "27c32fe7-77ea-4c9d-90f0-0ddab480f19c",
        "from": "c9b1a498-916d-4f53-8e97-841cadbf6300",
        "to": "46153a26-d2e1-4418-bf9d-bf88f04041ef"
    },
    {
        "id": "27d58ec4-81fb-4c40-86a8-0b7af54abe89",
        "from": "448a6d15-5133-42fd-a8f0-810aa8ffba08",
        "to": "ed12d8ae-386f-4714-96a7-5b84e701447e"
    }
]
}

export default defaultConfig