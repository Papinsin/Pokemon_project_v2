import { useState } from "react";
import { first151Pokemon, getFullPokedexNumber  , } from "../utils";

export function SideNav({selectedPokemonByID, setSelectedPokemonByID , showSideMenu , handleToggleMenu}) {
    const [searchingPokemon , setSearchingPokemon] = useState('')

    let filteredPokemonFunc = first151Pokemon.filter((filteredPokemon , filteredPokemonINDX)=>{
        if (filteredPokemon.toLocaleLowerCase().includes(searchingPokemon.toLocaleLowerCase())){
            return true
        }
        if( getFullPokedexNumber(filteredPokemonINDX).includes(searchingPokemon)){
            return true
        }

        return false
    })

    return (
        <nav className= {" " + (!showSideMenu ? " open" : " ")}>
            <div className = {'header' + (!showSideMenu ? " open" : " ")}>
                <h1 className="text-gradient">Pokedex</h1>
                <button className="open-nav-button" onClick={handleToggleMenu} >
                    <i className="fa-solid fa-arrow-left"></i>
                </button>
            </div>
            <input type="text" value={searchingPokemon} placeholder="e.x pikachu , 040" onChange={(e)=>{
                setSearchingPokemon(e.target.value)
            }} />
            {filteredPokemonFunc.map((pokemon, pokemonIndex)=>{
                const truePokedexNumber = first151Pokemon.indexOf(pokemon)
                console.log(first151Pokemon)
                return(
                    <button key={pokemonIndex} 
                    className={`nav-card ${selectedPokemonByID === pokemonIndex ? 'nav-card-selected' : '' }`}
                    onClick={()=>{
                        setSelectedPokemonByID(truePokedexNumber)
                    }}
                    >
                        <p>{getFullPokedexNumber(truePokedexNumber)}</p>
                        <p>{pokemon}</p>
                    </button>
                )
            })}
        </nav>
    )
}