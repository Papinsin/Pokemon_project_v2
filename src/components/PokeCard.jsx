import { useEffect, useState } from "react"
import { getFullPokedexNumber, getPokedexNumber, pokemonTypeColors } from "../utils"
import { TypeCard } from "./TypeCard"
import { Modal } from "./Modal"

export function PokeCard({ selectedPokemonByID }) {
    console.log(selectedPokemonByID === 0 ? "complete" : "no complete")

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const { name, height, abillities, stats, types, moves, sprites } = data || {}
    const [skill , setSkill] = useState(null)
    const [loadingSkill , setLoadingSkill] = useState(false)

    const imgList = Object.keys(sprites || {}).filter(val => {
        if (!sprites[val]) { return false }
        if (['version', 'other', 'versions'].includes(val)) { return false }

        return true
    })
    


    async function fetchPokemonData(cache, setData) {
        console.log("async function start")
        setLoading(true)
        try {
            const baseUrl = 'https://pokeapi.co/api/v2/'
            const suffix = 'pokemon/' + getPokedexNumber(selectedPokemonByID)
            const finaUrl = baseUrl + suffix
            const res = await fetch(finaUrl)
            const pokemonData = await res.json()
            setData(pokemonData)
            console.log('cached pokemon from data')

            cache[selectedPokemonByID] = pokemonData
            localStorage.setItem('pokedex', JSON.stringify(cache))


        }
        catch (err) {
            console.log(err.message)
        }
        finally {
            setLoading(false)
        }

    }

    async function fetchMoveData(move, moveUrl) {
        if (loadingSkill || !localStorage || !moveUrl ){return}
        // checking cash for move 
        let cacheMove = {}
        if(localStorage.getItem('pokemon-moves')){
            cacheMove = JSON.parse(localStorage.getItem('pokemon-moves'))
        }
        if (move in cacheMove){
            setSkill(cacheMove[move])
            console.log('found move in cache ')
            return
        }
        try{
            setLoadingSkill(true)
            const res = await fetch(moveUrl)
            const moveData = await res.json()
            console.log("fetched move from api" , moveData)
            const description = moveData?.flavor_text_entries.filter(val=>{
                return val.version_group.name = 'firered-leafgreen'
            })[0]?.flavor_text

            const skillData = {
                name : move,
                description
            }
            setSkill(skillData)
            cacheMove[move] = skillData
            localStorage.setItem('pokemon-moves', JSON.stringify(cacheMove))

        }
        catch(err){
            console.warn(err)
        }
        finally{
            setLoadingSkill(false)
        }

    }

    useEffect(() => {
        if (loading || !localStorage) {
            console.log("reachs loading error")
            return
        }


        // check  if the selected pokemon information is available in the cache 
        // define the cache 
        let cache = {}
        if (localStorage.getItem('pokedex')) {
            console.log("get idet from pekedex ?")
            cache = JSON.parse(localStorage.getItem('pokedex'))
        }

        // 2.check if the selected pokemon is in the cache, otherwise fetch from Api
        if (selectedPokemonByID in cache) {
            // read from cache
            setData(cache[selectedPokemonByID])
            console.log("fetch pokemon from local storage ")
        } else {
            // render info from API 
            fetchPokemonData(cache, setData)

        }

    }, [selectedPokemonByID])

    if (loading || !data) {
        return (
            <div>
                <h4>loading... Please wait</h4>
            </div>

        )
    }

    return (
        <div className="poke-card">
            { skill && ( <Modal handleCloseModal= {() => { setSkill(null)}}>
                <div>
                    <h6>Name</h6>
                    <h2 className="skill-name">{skill.name.replaceAll('-',' ')}</h2>
                </div>
                <div>
                    <h6>Description</h6>
                    <p>asdass</p>
                </div>
                </Modal>
                )}
            <div>
                <h4># {getFullPokedexNumber(selectedPokemonByID)}</h4>
                <h2>{name}</h2>
            </div>
            <div className="type-container">
                {
                    types.map((pokemonTypeObj, pokemonTypeIndex) => {
                        return (
                            <TypeCard type={pokemonTypeObj?.type?.name} key={pokemonTypeIndex}></TypeCard>
                        )
                    })
                }
            </div>
            <img className="default-img" src={'/pokemon/' + getFullPokedexNumber(selectedPokemonByID) + '.png'}
                alt={`${name}-large-image`} />
            {/* container for small images */}

            <div className="img-container">{
                imgList.map((spriteUrl, spriteIndex) => {
                    const imgUrl = sprites[spriteUrl]
                    return (
                        <img key={spriteIndex} src={imgUrl} alt={`${name}-img-${spriteUrl}`} ></img>
                    )
                })
            }</div>
            <div className="stats-card">
                {
                    stats.map((statObj, statInx) => {
                        const { stat, base_stat } = statObj
                        return (
                            <div className="stat-item" key={statInx}>
                                <p>{stat?.name.replaceAll('-', ' ')}</p>
                                <h5>{base_stat}</h5>
                            </div>
                        )
                    })
                }
            </div>

            <h3>Moves</h3>
            <div className="pokemon-move-grid">
                {moves.map((moveObj, moveInd) => {
                    return (
                        <button className="button-card pokemon-move" key={moveInd} onClick={() => {
                            fetchMoveData(moveObj?.move?.name, moveObj?.move?.url)
                        }}>
                            <p>{moveObj?.move?.name.replaceAll('-', ' ')}</p>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
