import React, { Component } from 'react';

class Clock extends Component {
  constructor() {
    super();
    this.state = { time: new Date() }; 
  }

  
  componentDidMount() {
   
    this.timer = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

 
  componentWillUnmount() {
    clearInterval(this.timer); 
  }

  render() {
    return (
      <div>
        <h2>🕒 Digital Clock</h2>
        <h1>{this.state.time.toLocaleTimeString()}</h1>
      </div>
    );
  }
}

export default Clock;



// import React, { useState, useEffect } from 'react';

// function Clock() {
//   // Step 1: Create state to store current time
//   const [time, setTime] = useState(new Date());

//   // Step 2: useEffect acts like lifecycle methods
//   useEffect(() => {
//     // Set interval to update time every second
//     const timer = setInterval(() => {
//       setTime(new Date());
//     }, 1000);

//     // Cleanup function (like componentWillUnmount)
//     return () => clearInterval(timer);
//   }, []); // empty array = run once when component mounts

//   return (
//     <div>
//       <h2>🕒 Digital Clock</h2>
//       <h1>{time.toLocaleTimeString()}</h1>
//     </div>
//   );
// }

// export default Clock;