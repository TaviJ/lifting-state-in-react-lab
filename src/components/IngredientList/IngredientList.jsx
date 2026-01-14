const IngredientList = ({ availableIngredients, addToBurger }) => {
  return (
    <div>
      <h2>Ingredients</h2>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {availableIngredients.map((ingredient) => (
          <li
            key={ingredient.name}
            style={{
              backgroundColor: ingredient.color,
              padding: "0.5rem 0.75rem",
              marginBottom: "0.5rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{ingredient.name}</span>
            <button onClick={() => addToBurger(ingredient)}>+</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientList;
