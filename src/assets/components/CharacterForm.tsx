import { useState } from "react"
import type { MyStates } from "../../App"

export const speciesLi = [
    { name: "ork", text: "nagy darab ork", emoji: "😍" },
    { name: "ember", text: "átlagos uncsi ember", emoji: "👍" },
    { name: "zombi", text: "agyatlan zombi", emoji: "👌" },
    { name: "vámpír", text: "félelmetes vérszívó vámpír", emoji: "😁" },
]

export const names =[]



const CharacterForm = (props: MyStates) => {

    return (
        <div>
            <form>

                <div>
                    <label>név</label>
                    <input type="text" value={props.name} onChange={(e) => props.setName(e.target.value)} />

                </div>

                <div>
                    <label>faj</label>
                    <select value={props.species} onChange={(e) => props.setSpecies(Number(e.target.value))}>
                        {speciesLi.map((spec, idx) => <option value={idx}>{spec.name}</option>)}
                    </select>
                </div>
            </form>
        </div>
    )
}

export default CharacterForm