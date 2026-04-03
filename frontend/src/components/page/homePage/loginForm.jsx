import React from "react";
import axios from "axios";
import {Navigate} from "react-router-dom";


class LoginForm extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            loginOrEmail:'',
            password:'',
            errors:'',
            message:'',
            redirect: false, // для перенаправления
        }
    }
    handleInputChange = (e) => {
        this.setState({[e.target.name]: e.target.value})
    }
    handelSubmit = async (e) => {
        e.preventDefault();
        const { loginOrEmail, password } = this.state;

        try {
            const response = await axios.post('http://localhost:3000/api/users/login', {
                login: loginOrEmail,
                password : password,
            });

            const token = response.data.token;
            localStorage.setItem('token', token);
            this.setState({ message: 'Login Successful', errors: null, redirect: true });
        } catch (errors) {
            this.setState({ errors: 'Incorrect login or password', message: null });
        }
    };

    render() {
        const { loginOrEmail, password, redirect, errors, message } = this.state;

        if (redirect) {
            return <Navigate to="/forum" />; //  перенаправление на /forum
        }

        return (
            <div>
                <form onSubmit={this.handelSubmit}>
                    <label htmlFor="loginOrEmail">Login</label>
                    <input onChange={this.handleInputChange} name="loginOrEmail" type="text" placeholder="login or email" value={loginOrEmail}/><br/>
                    <label htmlFor="password">Password</label>
                    <input onChange={this.handleInputChange} type="password" placeholder="password" name="password" value={password}/><br/>
                    <button type="submit">Login</button>
                </form>
                {errors && <p style={{ color: 'red' }}>{errors}</p>}
                {message && <p style={{ color: 'green' }}>{message}</p>}
            </div>
        );
    }
}


export default LoginForm;