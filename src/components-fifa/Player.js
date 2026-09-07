import Card from 'react-bootstrap/Card';


function Player({player}) {
  return (
    <Card style={{ width: '18rem' }} className='playerCard'>
      <img src={player.image} className='image' />
      <Card.Body>
        <Card.Title> <h3>{player.name} <br />
        <span>{player.nationality}</span></h3> 
        </Card.Title>
        <hr />
        <Card.Text>
        <p>{player.team === 'retired' ? <i>{player.team}</i> : player.team}</p>
        <hr />
         <p>Number {player.jerseyNumber}</p>
         <p>{player.age} years old</p>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Player;