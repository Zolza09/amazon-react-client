import React, { Component } from "react";
import Login from "./Login.jsx";

export default class App extends Component {
  state = {
    token: null,
  };

  render() {
    return (
      <div>
        <Login />
      </div>
    );
  }
}