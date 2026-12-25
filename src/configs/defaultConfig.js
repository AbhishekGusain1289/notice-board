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
    },
    {
        "id": "2ba32df4-932e-4438-bdb5-b44d2a8baa95",
        "type": "image",
        "src": "./logo/logo.png",
        "x": 145.55552164713512,
        "y": 318.4444427490228,
        "width": 306,
        "height": 306,
        "description": "Drag or Paste Images"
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
        "id": "27d58ec4-81fb-4c40-86a8-0b7af54abe89",
        "from": "448a6d15-5133-42fd-a8f0-810aa8ffba08",
        "to": "ed12d8ae-386f-4714-96a7-5b84e701447e"
    },
    {
        "id": "120a1dad-0eab-4def-9aed-e587c928042e",
        "from": "2ba32df4-932e-4438-bdb5-b44d2a8baa95",
        "to": "46153a26-d2e1-4418-bf9d-bf88f04041ef"
    }
]
}

export default defaultConfig