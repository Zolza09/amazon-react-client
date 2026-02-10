import React, { Component } from "react";

export default class Login extends Component {
  state = {
    email: null,
    password: null,
    error: null,
    loading: false,
  };

  render() {
    return (
      <div>
        <h1>Login</h1>
      </div>
    );
  }
}