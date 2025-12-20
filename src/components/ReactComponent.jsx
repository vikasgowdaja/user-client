import React from "react";
import logo from '../assets/Logo.jpg';


class ReactComponent extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
        <img src={logo} alt="KA Logo" style={{
            width: '200px',       // Set the width of the image
            height: '200px',      // Set the height of the image
            borderRadius: '50%',  // Make the image circular
            border: '2px solid black', // Add a border (optional)
            objectFit: 'cover',   // Ensures the image fits properly in the circle
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)' // Add shadow (optional)
          }}   />

        <h1>Vikas Gowda J A</h1>
      </div>
    );
  }
}

export default ReactComponent;
