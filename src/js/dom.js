export function displayRepository(repository){
    const resultContainer = document.querySelector("#repository-result");
     resultContainer.innerHTML =`<div class="rounded-lg border border-gray-700 p-6 ">
     <h2 class="text-2xl font-bold mb-4">${repository.name}</h2>
     <p class="mt-2 text-gray-400">${repository.description || "No description available."}</p>
     <p class="mt-2 text-gray-400">Stars: ${repository.stargazers_count}</p>
     <p class="mt-2 text-gray-400">Forks: ${repository.forks_count}</p>
     <div class="flex items-center mt-4 ">
        <a href="${repository.html_url}" target="_blank" class="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 rounded-md  px-5 py-3 font-semibold shadow-[0_5px_0_#14532d]
 transition-all duration-150 hover:shadow-[0_3px_0_#14532d] hover:translate-y-[2px] active:translate-y-[5px] active:shadow-none bg-line-white">View on GitHub</a>

<button id="find-another" type="button"
    class="mt-4 ml-90 rounded-lg bg-gray-600 px-4 py-2 text-white hover:bg-gray-700">
    Find Another
</button></div>
  
   </div>`;

   


}
export function displayLoading() {
    const resultContainer = document.querySelector("#repository-result");

    resultContainer.innerHTML = `
        <p class="text-gray-400 text-center p-6">
            Finding a repository...
        </p>
    `;
}
export function displayError(message) {
    const resultContainer = document.querySelector("#repository-result");

    resultContainer.innerHTML = `
        <p class="rounded-lg border border-red-700 bg-red-950 p-4 text-red-300">
            ${message}
        </p>
    `;
}