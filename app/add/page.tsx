"use client"
import Image from "next/image";
import { addGames, deleteGame, getGames } from "@/dataservices/dataservices";
import { Games, newGames } from "@/types/types";
import { useEffect, useState, SubmitEvent } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useRouter } from "next/navigation";

export default function Add() {

  const [games, setGames] = useState<Games[]>([]);
  const [name, setName] = useState<string>("");
  const [gameConsole, setGameConsole] = useState<string>("");
  const [timesPlayed, settimesPlayed] = useState<number>(0);
  const [playedToday, setPlayedToday] = useState<boolean>(true);

  const [message, setMessage] = useState<string>("");

    const router = useRouter();


  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const games: newGames = {
      name: name,
      console: gameConsole,
      timesPlayed: Number(timesPlayed),
      playedToday: Boolean(playedToday)
    }

    try {
      const savedGames = await addGames(games);
      console.log(savedGames);

     router.push("/")
    } catch (error) {
      console.error("Couldn't save the game. Check the console")
      setMessage("Couldn't save the game.");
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

   

      <form onSubmit={handleSubmit} className="mb-4 flex-wrap gap-2">
        <div>
          <p>Name:</p>
          <input type="text"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <p>Console:</p>
          <input type="text"
            placeholder="Console"
            value={gameConsole}
            onChange={(event) => setGameConsole(event.target.value)}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <p>Times played:</p>
          <input type="number"
            placeholder="5"
            value={timesPlayed}
            onChange={(event) => settimesPlayed(Number(event.target.value))}
            required
            className="rounded border border-gray-300 px-3 py-2"
          />
        </div>

        <div>
          <p>Played Today?:</p>
          <Checkbox
            id="playedGame"
            checked={playedToday}
            onCheckedChange={setPlayedToday}
          />
        </div>

        <button type="submit" className="mt-5 rounded hover:bg-green-700 bg-green-600 px-3 py-2 text-white">Save game</button>
        <a href="../" className="rounded hover:bg-red-900 bg-red-600 px-3 py-2 ml-10 text-white">Back</a>
      </form>

      {message !== "" && <p>{message}</p>}

    </main>
  );
}
