import PropTypes from 'prop-types'
import './AnimalCard.css'

// Exercise 19: AnimalCard with PropTypes validation.
// React 19 removed `defaultProps` for function components, so the default for
// `additional` is provided as a default parameter in the destructuring below.
export default function AnimalCard({
  name,
  scientificName,
  size,
  diet,
  additional = { notes: 'No Additional Information' },
}) {
  const showAdditional = (info) => {
    // Convert the object to an array of [key, value] pairs, turn each pair into
    // a "key: value" string, join with line breaks, then alert it.
    const message = Object.entries(info)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')
    alert(message)
  }

  return (
    <div className="animal-card">
      <h3>{name}</h3>
      <p className="scientific-name">{scientificName}</p>
      <p>Size: {size}</p>
      <p>Diet: {diet.join(', ')}</p>
      <button onClick={() => showAdditional(additional)}>More Info</button>
    </div>
  )
}

AnimalCard.propTypes = {
  additional: PropTypes.shape({
    link: PropTypes.string,
    notes: PropTypes.string,
  }),
  diet: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  scientificName: PropTypes.string.isRequired,
  size: PropTypes.number.isRequired,
}
