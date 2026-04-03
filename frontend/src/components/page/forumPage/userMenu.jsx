import React from 'react';
import { FaUser } from 'react-icons/fa';
import {Navigate} from "react-router-dom";

class UserMenu extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isMenuOpen: false,
            redirect: false, // для перенаправления
        };
        this.toggleMenu = this.toggleMenu.bind(this);
        this.handleLogout = this.handleLogout.bind(this);
        this.handleClickOutside = this.handleClickOutside.bind(this);
        this.menuRef = React.createRef();
    }
    componentDidMount() {
        document.addEventListener('mousedown', this.handleClickOutside);
    }
    componentWillUnmount() {
        document.removeEventListener('mousedown', this.handleClickOutside);
    }
    toggleMenu() {
        this.setState((prevState) => ({isMenuOpen: !prevState.isMenuOpen,}));
    }
    handleClickOutside(event) {
        if (this.menuRef.current && !this.menuRef.current.contains(event.target)) {
            this.setState({ isMenuOpen: false });
        }
    }
    handleLogout() {// Удаление токена из localStorage
        localStorage.removeItem('token');// Перенаправление на главную страницу
        this.setState({ redirect: true });
    }
    render() {
        const { isMenuOpen, redirect } = this.state;
        if (redirect) {
            return <Navigate to="/" />; // перенаправление на /forum
        }
        return (
            <div className="user-menu" ref={this.menuRef}>
                <button className="user-icon" onClick={this.toggleMenu}>
                    <FaUser size={24} color="#000" />
                </button>
                {isMenuOpen && (
                    <div className="dropdown-menu">
                        <a href="/profile">Профиль</a>
                        <a href="/settings">Настройки</a>
                        <button onClick={this.handleLogout}>Выйти</button>
                    </div>
                )}
            </div>
        );
    }
}

export default UserMenu;