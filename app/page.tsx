"use client"
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { addGames, deleteGame, editGame, getGames } from "@/dataservices/dataservices";
import { Games, newGames } from "@/types/types";
import { useEffect, useState, SubmitEvent } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";

export default function Home() {

  const [games, setGames] = useState<Games[]>([]);

  const [message, setMessage] = useState<string>("Loading Games");

  const loadGames = async (): Promise<void> => {
    try {
      const data = await getGames();
      setGames(data);
      setMessage("");

      // const boolYN = ""
      // if (games.playedToday == true)

    } catch (error) {
      console.error(error);
      setMessage("Couldn't load the the games check the console.")
    }
  }

  useEffect(() => {
    loadGames();
  }, []);


  const handleDelete = async (id: number) => {
    try {
      await deleteGame(id)
      loadGames()
    } catch (error) {
      console.error("Couldn't delete the game. Check the console")
      setMessage("Couldn't delete the game.");
    }
  }

  const handleSwitch = async (id: number, game: Games) => {
    try{
      game.playedToday = !game.playedToday
      console.log(game.playedToday);
      await editGame(id, game)
      loadGames()
    } catch (error) {
      console.error("Couldn't edit the game. Check the console")
      setMessage("Couldn't edit the game.");
    }
  }

  const handleAdd = async (id: number, game: Games) => {
    try{
      game.timesPlayed = game.timesPlayed + 1
      console.log(game.timesPlayed);
      await editGame(id, game)
      loadGames()
    } catch (error) {
      console.error("Couldn't edit the game. Check the console")
      setMessage("Couldn't edit the game.");
    }
  }

  return (

    <main className="mx-auto w-full max-w-2xl p-8">

    {/* <div className="mb-10 ">
      <h1 className="text-2xl font-bold bg-blue-400 rounded-xl px-2 w-34">Games List</h1>
      <nav className="flex justify-end gap-5">
        <a href="/" className="hover:bg-amber-400 bg-amber-200 px-2 rounded">List</a>
        <a href="/add" className="hover:bg-amber-400 bg-amber-200 px-2 rounded">Add</a>
      </nav>
    </div> */}
      

      <a href="./add" className="text-white hover:bg-green-700 bg-green-600 rounded p-1 ">Add game</a>

      {message !== "" && <p>{message}</p>}

      <p>Games in Database: {games.length}</p>

      {/* <ul>
        {games.map((game) => (

          <li key={game.id} className="flex justify-between border-t border-gray-200 p-y">
            <strong>{game.name}</strong>
            <span>{game.console}</span>
            <span>{game.timesPlayed}</span>
            <span>{String(game.playedToday)}</span>
              <button type="submit" onClick={()=> handleDelete(game.id)} className=" rounded bg-red-600 px-3 text-white">Delete</button>
          </li>
        ))}
      </ul> */}

            <div className='flex flex-col '>
                {games.map((game, index) => (
                    <Card key={index} className="mb-3 border border-black shadow-xl" >
                        <CardHeader>
                            <CardTitle className="font-bold">{game.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex justify-evenly">
                            <div className="flex flex-col">
                              <p>Console:</p>
                              <p>{game.console}</p>
                            </div>
                            <div className="flex flex-col">
                              <p>Played {game.timesPlayed} times</p>
                              <button type="submit" onClick={()=> handleAdd(game.id, game)} className="bg-red-200 rounded hover:bg-red-300">Add</button>
                            </div>
                            <div className="flex flex-col">
                              <p>Played today?: {String(game.playedToday)}</p>
                              <button type="submit" onClick={()=> handleSwitch(game.id, game)} className="bg-red-200 rounded hover:bg-red-300">Switch</button>
                            </div>
                            <button type="submit" onClick={()=> handleDelete(game.id)} className=" rounded hover:bg-red-900 bg-red-600 px-3  text-white">Delete</button>
                        </CardContent>
                    </Card>
                ))}
            </div>
    </main>
  );
}
