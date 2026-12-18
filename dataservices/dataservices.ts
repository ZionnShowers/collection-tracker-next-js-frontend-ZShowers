import { Games, newGames } from "@/types/types";

const baseURL = "https://zionnscollectiontracker-ejgyf2f3dka7fqhg.westus3-01.azurewebsites.net/api/games";

export const getGames = async (): Promise<Games[]> => {
    const response = await fetch(baseURL);
    
    if(!response.ok){
        throw new Error("Failed to get games");
    }

    const data: Games[] = await response.json();
    return data;
}

export const addGames = async (newGames : newGames): Promise<Games> => {
    const response = await fetch(baseURL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newGames)
    })

    if(!response.ok) {
        throw new Error("Game didn't get added");
    }

    const data: Games = await response.json();
    return data;
}

export const editGame = async (id : Number, game : Games): Promise<Games> => {
    const response = await fetch(baseURL + "/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(game)
    })

    if(!response.ok) {
        throw new Error("Game didn't get updated");
    }

    const data: Games = await response.json();
    return data;
}

export const deleteGame = async (id : Number): Promise<void> => {
    const response = await fetch(baseURL + "/" + id, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
    })

    if(!response.ok) {
        throw new Error("Game didn't get removed");
    }
}