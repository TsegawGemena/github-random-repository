import "./styles/input.css";

import {fetchData} from "./js/api.js";

fetchData("javascript")
    .then(data=>{
        console.log(data);

    })
    .catch(error=>{
        console.error("error");
    });