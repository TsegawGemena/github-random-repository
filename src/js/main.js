import {fetchData} from "./api.js";
 const form = document.querySelector("#repo-form");
 const languageInput = document.querySelector("#language");

 form.addEventListener("submit", async (event)=>{
    event.preventDefault();
    const language = languageInput.value.trim().toLowerCase();
    if (!language){
        return;
    }
    try{
        const data = await fetchData(language);
        console.log(data);
    }catch(error){
        console.error(error);
    }
 });