export async function fetchData(language){
    const url = `https://api.github.com/search/repositories?q=language:${language}`;
    const response = await fetch(url);

    if (!response.ok){
        const errorMessage = await response.text();
        throw new Error(`Error fetching data:${errorMessage}`);

    }
    const data = await response.json();
    console.log(data);
    return data;
}