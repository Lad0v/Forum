import React from 'react';
import Home from './components/page/homePage/Home.jsx';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Forum from './components/page/forumPage/Forum.jsx';

class App extends React.Component {
  render() {
   return (
   <BrowserRouter>
     <Routes>
       <Route path="/" element={<Home/>}/>
       <Route path="/home" element={<h1>Hello world</h1>}/>
       <Route path="/forum" element={<Forum/>}/>
     </Routes>
   </BrowserRouter>
   );
  }
}

export default App;