export async function fetchData(language){

    const query = language === "all"
        ? ""
        : `language:${language}`;
    const params = new URLSearchParams({
        q: query,
        per_page:"100"
    });

    const url = `https://api.github.com/search/repositories?${params}`;

    const response = await fetch(url);

    if (!response.ok){
        const errorMessage = await response.text();
        throw new Error(`Error fetching data:${errorMessage}`);

    }
    const data = await response.json();
   
    return data;
}