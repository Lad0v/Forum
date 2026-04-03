import React from 'react';
import ForumForm from "./forumForm";
import Posts from "./posts";
import UserMenu from "./userMenu";
import './Forum.css'

class Forum extends React.Component {

  render() {
    return (
        <div className="forum-page">
            <header className="forum-header">
                <h1 className="forum-title">Forum</h1>
                <UserMenu />
            </header>

            <div className="forum-form-section">
                <ForumForm />
            </div>

            <ul className="forum-posts">
                <Posts />
            </ul>
        </div>

    );
  }

}


export default Forum;