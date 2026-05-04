import { useState } from 'react'
import Header from './components/header'
import { SideNav } from './components/SideNav'
import { PokeCard } from './components/PokeCard'

function App() {
  const [selectedPokemonByID, setSelectedPokemonByID] = useState(0);
  const [showSideMenu, setShowSideMenu] = useState(false);

  function handleToggleMenu() {
    // The correct way
    setShowSideMenu(!showSideMenu);
  }
  return (
    <>
      <Header handleToggleMenu={handleToggleMenu} />
      <SideNav
        showSideMenu={showSideMenu}
        selectedPokemonByID={selectedPokemonByID}
        setSelectedPokemonByID={setSelectedPokemonByID}
        handleToggleMenu={handleToggleMenu}
      />
      <PokeCard selectedPokemonByID={selectedPokemonByID} />
    </>
  )
}

export default App
