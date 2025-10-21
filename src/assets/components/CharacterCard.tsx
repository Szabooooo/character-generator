import type { MyStates } from "../../App"
import { speciesLi } from "./CharacterForm"

const CharacterCard = (props: MyStates) => {
  return (
    <div>
        <div style={{fontSize: "5rem"}}>
            {speciesLi[props.species].emoji}
        </div>
        <p>{props.name} egy {speciesLi[props.species].text}.</p>
    </div>
  )
}

export default CharacterCard