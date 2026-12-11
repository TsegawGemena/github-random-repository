import {fetchData} from "./api.js";
import {displayRepository} from "./dom.js";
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
        const randomIndex = Math.floor(Math.random() * data.items.length);
        const repository = data.items[randomIndex];
        displayRepository(repository);
    }catch(error){
        console.error(error);
    }
 });