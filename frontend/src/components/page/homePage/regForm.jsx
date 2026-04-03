import React from "react";
import axios from "axios";
import {data, Navigate, useNavigate} from "react-router-dom";

class RegistorForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            username:'',
            login:'',
            password:'',
            Rpassword:'',
            errors:null,
            message:null,
            redirect: false,
        }
    }
    handelSubmit = async (e) => {
        e.preventDefault();
        const {username, login, password, Rpassword} = this.state;
        if(password !== Rpassword){
            this.setState({errors:'Passwords do not match', message:null})
        }
        try{
            const response = await axios.post('http://localhost:3000/api/users/reg', {username, login, password});
            const token = response.data.token;

            localStorage.setItem('token', token);

            this.setState({message:'User created', errors:null, redirect:true})
        }catch (errors){
            this.setState({errors:errors.response.data.errors, message:null})
        }
    }
    handleChange = (e) => {
        this.setState({[e.target.name]: e.target.value})
    }
    render() {
        const {username, login, password, Rpassword, redirect} = this.state;
        if (redirect) {
            return <Navigate to="/forum" />; //  перенаправление на /forum
        }
        return (
            <div>
                <form onSubmit={this.handelSubmit}>
                    <label form="username">Name</label>
                    <input name="username" type="text" placeholder="username" value={username} onChange={this.handleChange}/><br/>
                    <label form="login">Login</label>
                    <input name="login" type="email" placeholder="email" value={login} onChange={this.handleChange}/><br/>
                    <label form="password">Password</label>
                    <input type="password" placeholder="password" name="password" value={password} onChange={this.handleChange}/><br/>
                    <label form="Cpassword">Repeat Password</label>
                    <input type="password" placeholder="password" name="Rpassword" value={Rpassword} onChange={this.handleChange}/><br/>
                    <button type="submit">Login</button>
                </form>
                {this.errors && <p style={{ color: 'red' }}>{this.errors}</p>}
                {this.message && <p style={{ color: 'green' }}>{this.message}</p>}
            </div>
        );
    }
}




export default RegistorForm;