import { useState } from "react"
import CharacterCard from "./assets/components/CharacterCard"
import CharacterForm, { names, speciesLi} from "./assets/components/CharacterForm"

export type MyStates ={
  species : number,
  setSpecies: React.Dispatch<React.SetStateAction<number>>,
  name: string,
  setName: React.Dispatch<React.SetStateAction<string>>
}

export const App = () => {
    const [species, setSpecies] = useState<number>(0)
    const [name, setName] = useState<string>(names[Math.floor(Math.random() * names.length)])
  return (
    <div>
      <CharacterForm name={name} setName={setName} species={species} setSpecies={setSpecies}/>
      <CharacterCard name={name} setName={setName} species={species} setSpecies={setSpecies}/>
    </div>
  )
}

export default App