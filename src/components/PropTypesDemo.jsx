import AnimalCard from './AnimalCard'
import animals from '../data/animals'

// Exercise 19: render the list of animals by reusing a common AnimalCard.
const PropTypesDemo = () => {
  return (
    <div>
      <h1>PropTypes Demo</h1>
      {animals.map((animal) => (
        <AnimalCard
          key={animal.name}
          name={animal.name}
          scientificName={animal.scientificName}
          size={animal.size}
          diet={animal.diet}
          additional={animal.additional}
        />
      ))}
    </div>
  )
}

export default PropTypesDemo
