import React from 'react'
import Props from './components/Props'
import react from './assets/react.svg'
import Clock from './components/Clock'
import Counter from './components/counter.jsx'
import NameList from './components/NameList.jsx'
import SignUpForm from './components/SignUpForm.jsx'
import Button from './components/Button.jsx'
const App = () => {
  const handleClick = (label) => {
    alert(`${label} Button Clicked!`);
  };

  return (
    <>
      <h1>react app</h1>
      <nav>
        <h3>home</h3>
        <h3>contacts</h3>
        <h3>about</h3>
        <Props name="Amit" age={30} image={react} />
        <Clock />
        <Counter />
        <NameList />
        <SignUpForm />
      </nav>

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>React Button Component Example</h2>
        <Button
          type="primary"
          label="Primary"
          onClick={() => handleClick("Primary")}
        />
        <Button
          type="secondary"
          label="Secondary"
          onClick={() => handleClick("Secondary")}
        />
        <Button
          type="danger"
          label="Danger"
          onClick={() => handleClick("Danger")}
        />
      </div>
    </>
  );
}

export default App;
