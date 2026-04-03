import React from 'react';
import LoginForm from "./loginForm";
import RegistorForm from "./regForm";
import './Home.css'

class Home extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      isLogin:'login'
    }
  }

  showLogin = () => {
    this.setState({isLogin:'login'})
  }
  showRegistor = () => {
    this.setState({isLogin:'registor'})
  }


  render() {
    const { isLogin } = this.state;

    return (
        <div className="home-page">
          <header className="header">Home</header>

          <div className="auth-container">
            <div className="auth-toggle">
              <button onClick={this.showLogin}>Login</button>
              <button onClick={this.showRegistor}>Register</button>
            </div>

            <div className="auth-form">
              {isLogin === 'login' ? (
                  <div key="login" className="form-wrapper fade-in">
                    <LoginForm />
                  </div>
              ) : (
                  <div key="register" className="form-wrapper fade-in">
                    <RegistorForm />
                  </div>
              )}
            </div>

          </div>
        </div>
    );
  }

}

export default Home;