import React from "react";
import axios from "axios";


class Posts extends React.Component {
    state = {
        posts: [],
        loading: true,
        error: null,
    };
    componentDidMount()
    {
        axios.get('http://localhost:3000/api/forum')
            .then((response) => {
                this.setState({ posts: response.data, loading: false });
            })
            .catch((error) => {
                console.error('Ошибка при загрузке постов:', error);
                this.setState({ error: 'Ошибка загрузки данных', loading: false });
            });
    }


    render()
    {
        const { posts, loading, error } = this.state;

        if (loading) {
            return <div>Загрузка...</div>;
        }

        if (error) {
            return <div>{error}</div>;
        }
        return (
            <div>
                <h1>Форум</h1>
                {posts.map((post) => (
                    <div key={post.id}>
                        <h1>{post.title}</h1>
                        <h2>User: {post.user}</h2>
                        <p>{post.content}</p>
                        <h5>Time Created {post.timeCreated}</h5>
                        <h5>Date Created {post.dateCreated.split('T')[0]}</h5>
                    </div>
                ))}
            </div>
        )
    }
}


export default Posts;