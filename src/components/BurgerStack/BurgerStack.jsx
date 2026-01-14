const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <div>
      <h2>Your Burger</h2>

      {stack.length === 0 ? (
        <p>Add ingredients to start stacking!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {stack.map((ingredient, index) => (
            <li
              key={`${ingredient.name}-${index}`}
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
              <button onClick={() => removeFromBurger(index)}>X</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BurgerStack;
