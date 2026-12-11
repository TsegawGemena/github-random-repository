import {fetchData} from "./api.js";
import {displayRepository, displayLoading, displayError} from "./dom.js";
import {getRandomRepository} from "./repositories.js";
 const form = document.querySelector("#repo-form");
 const languageInput = document.querySelector("#language");

 form.addEventListener("submit", async (event)=>{
    event.preventDefault();
    displayLoading();
    const language = languageInput.value.trim().toLowerCase();
    if (!language){
        return;
    }
    try{
        const data = await fetchData(language);
        const repository = getRandomRepository(data.items);
        displayRepository(repository);
    }catch(error){
        console.error(error);
            displayError(error.message);

    }


 });

 const resultContainer = document.querySelector("#repository-result");
 resultContainer.addEventListener("click",(event)=>{
    if (event.target.id === "find-another"){
        form.requestSubmit();
    }
 });