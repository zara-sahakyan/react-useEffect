/** @format */
import './Content.css';

export default function Content({active, items}) {
  return (
    <div className="content-area">
      {active === 'user' &&
        <div className="cards-grid">
          {items.map (user => (
            <div key={user.id} className="user-card">
              <img src={user.image} alt={user.firstName} />
              <h3>
                {user.firstName} {user.lastName}
              </h3>
              <p>Gender: {user.gender}</p>
              <p>Eye Color: {user.eyeColor}</p>
              <p><span className="subtitle-red">Age:</span> {user.age}</p>
              <p><span className="subtitle-green">{user.email}</span></p>
            </div>
          ))}
        </div>}

      {active === 'recipes' &&
        <div className="cards-grid">
          {items.map (recipes => (
            <div key={recipes.id} className="user-card">
              <img src={recipes.image} alt={recipes.name} />
              <h3>
                {recipes.name}
              </h3>
              <p>
                <span className="subtitle-green">Ingredients:</span>
                {recipes.ingredients}
              </p>
              <p>
                <span className="subtitle-red">Cooking Time:</span>
                {recipes.cookTimeMinutes}
                mins
              </p>
            </div>
          ))}
        </div>}
      {active === 'products' &&
        <div className="cards-grid">
          {items.map (product => (
            <div key={product.id} className="user-card">
              <h3>
                {product.title}
              </h3>
              <p>Category: {product.category}</p>
              <p>
                <span className="subtitle-green">Description:</span>
                {product.description}
              </p>
              <p>
                <span className="subtitle-red">Price:</span>
                {product.price}
              </p>
            </div>
          ))}
        </div>}
    </div>
  );
}
