// // Creating XHR Objects
// let request = new XMLHttpRequest();

// let url = "https://meowfacts.herokuapp.com/";
// // XHR has several methods to communicate with the server
// request.open("GET", url, true);


// async function getData(){
//     try {
//         let options = {
//             //HTTP request method 
//             method: 'GET',
//             headers: {
//                 // Meta data about the request/data
//             },
//             body:{
//                 //Any data we want to send
//             }
//         };

//         let response = await fetch('www.url.com', options)
//     } catch (err) {
//         console.error(err.message)
//     }
// }

    const dog = document.getElementById('dog');
    dog.addEventListener("click", getNewDog);

    async function getNewDog() {
        dog.style.cursor = 'wait';
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const jsonData = await response.json();
        const url = jsonData.message;

        dog.src = url;
        dog.style.cursor = 'pointer';
    }

    getNewDog();