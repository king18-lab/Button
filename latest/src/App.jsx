import "./App.css";
import Button from "./components/Button/Button";

function App() {
  const handleClick = () => {
    alert("Button Clicked!");
  };

  return (
    <div className="container">
      <h1>Reusable Button Component</h1>

      <Button
        text="Primary Small"
        variant="primary"
        size="small"
        onClick={handleClick}
      />

      <Button
        text="Secondary Medium"
        variant="secondary"
        size="medium"
        onClick={handleClick}
      />

      <Button
        text="Danger Large"
        variant="danger"
        size="large"
        onClick={handleClick}
      />

      <Button
        text="Success Loading"
        variant="success"
        loading={true}
      />

      <Button
        text="Disabled Button"
        disabled={true}
      />
    </div>
  );
}

export default App;