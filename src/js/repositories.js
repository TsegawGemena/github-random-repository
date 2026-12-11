export function getRandomRepository(repositories){
    if (!repositories.length){
        return null;
    }
    const randomIndex = Math.floor(Math.random() * repositories.length);
    return repositories[randomIndex];
}