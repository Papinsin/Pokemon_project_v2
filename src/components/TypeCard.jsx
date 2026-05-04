import { pokemonTypeColors } from "../utils";

export function TypeCard({type}){
    return(
        <div>
            <p className="type-tile" style={{
                color:pokemonTypeColors?.[type]?.color,
                background:pokemonTypeColors?.[type].background
            }}>{type}</p>
        </div>
    )
}