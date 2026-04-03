// ForumForm.jsx
import React from 'react';
import axios from 'axios';
import { withNavigation } from './withNavigation';  // импорт обёртки

class ForumForm extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            title: '',
            content: '',
        };
    }

    handleSubmit = async (e) => {
        e.preventDefault();
        const { title, content } = this.state;

        try {
            const response = await axios.post('http://localhost:3000/api/forum', {
                title,
                content,
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });

            console.log(response.data);
            this.props.navigate('/forum'); // используем navigate для перехода на другую страницу
        } catch (err) {
            if (err.response && err.response.status === 401) {
                console.log('Unauthorized');
                this.props.navigate('/'); // перенаправление на главную страницу
            } else {
                console.log('Error', err);
            }
        }
    };

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    };

    render() {
        const { title, content } = this.state;

        return (
            <div>
                <h3>Enter Message</h3>
                <form onSubmit={this.handleSubmit}>
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={title}
                        onChange={this.handleChange}
                    />
                    <label htmlFor="content">Message</label>
                    <textarea
                        name="content"
                        placeholder="Content"
                        rows="5"
                        cols="50"
                        value={content}
                        onChange={this.handleChange}
                    ></textarea>
                    <button type="submit">Send</button>
                </form>
            </div>
        );
    }
}

// Оборачиваем компонент в withNavigation для передачи navigate
export default withNavigation(ForumForm);
