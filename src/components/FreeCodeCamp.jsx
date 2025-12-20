import React, { Component } from "react";

class RComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: " PARUL University ",
    };
  }
  toggleVisibility() {
    this.setState((state) => {
      if (state.visibility === true) {
        return { visibility: false };
      } else {
        return { visibility: false };
      }
    });
  }

  render() {
    // Change code below this line
    const name = this.state.name;
    // Change code above this line
    return (
      <div>
        {/* Change code below this line */}
        <h1>{name}</h1>
        {/* Change code above this line */}
      </div>
    );
  }
}

export default RComponent;
