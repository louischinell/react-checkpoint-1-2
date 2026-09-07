import React from 'react'
import players from '../utils/players'
import Player from './Player'

function PlayerList() {
  return (
    <div className='grid'>
        {players.map((player) => 
          (  <Player player={player} />)
        )}
    </div>
  )
}

export default PlayerList