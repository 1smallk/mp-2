import { useState, useEffect} from 'react'
import type { DogInfo } from './interfaces/DogInfo'
import DogsUI from './components/DogsUI'

export default function App() {
  // useState Hook to store Data.
  const [data, setData] = useState<DogInfo[]>([])

 // useEffect Hook for error handling and re-rendering.
  useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://dogapi.dog/api/v2/breeds/");
            const result = await rawData.json();
    setData(result.data);
        }
        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was the error: " + e));
    }, []);

    return(
        <div>
            <DogsUI data={data}/>
        </div>
    )
}