import logo from "./logo.svg";
import "./App.css";
import UserList from "./UserList";
import { Link, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import UserDetail from "./UserDetail";
import NotFound from "./NotFound";
import AITools from "./AITools";
import UserPic from "./UserPic";
import Counter3 from "./Counter3";
import Timer from "./Timer";
import { useState,useEffect } from "react";
import AIQuote from "./AIQuote";
import AIGenerator from "./AIGenerator";
import SlideImage from "./SlideImage";
import { AddUser } from "./AddUser";
import { AddAIContent } from "./AddAIContent";
import { AIRequest } from "./AIRequest";

function App() {
  // const userList = [
  //   {
  //     name: "Cuban",
  //     pic: "https://images.unsplash.com/photo-1618641986557-1ecd230959aa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZmlsZXxlbnwwfHwwfHw%3D&w=1000&q=80",
  //     bio: "Employee experience (EX) is the overall journey and set of perceptions an employee forms from hiring to departure, shaped by daily interactions, tools, culture, and policie",
  //   },
  //   {
  //     name: "Spencer",
  //     pic: "https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZmlsZXxlbnwwfHwwfHw%3D&w=1000&q=80",
  //   },
  //   {
  //     name: "Robert",
  //     pic: "https://hips.hearstapps.com/hmg-prod/images/gettyimages-2165950545-69600af8c9b0d.jpg?crop=0.670xw:1.00xh;0.134xw,0&resize=1120:*",
  //   },
  //   {
  //     name: "Einstein",
  //     pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1YL7IWSvSffFXEed6IsUDha2DDypFDtFPkWp7aQYvFoGTxf8p-wurFl_s&s=10",
  //   },
  // ];
  const [show, setShow] = useState(false);
  const [userList, setUserList] = useState([]);
  useEffect(() => {
    fetch("https://68365c23664e72d28e408c5d.mockapi.io/users")
      .then((data) => data.json())
      .then((userList) => setUserList(userList));
  }, []);
  return (
    <div className="App">
      <nav className="nav-list">
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/users/add">Add User</Link>
        <Link to="/ai-tools">AI Tools</Link>
        <Link to="/ai-addcontent">AddAIContent</Link>
        <Link to="/ai-request">AI Request</Link>
        <a href="/users">Users with anchor</a>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList users={userList} />} />
        <Route path="/people" element={<Navigate replace to="/users" />} />
        <Route path="/users/:id" element={<UserDetail users={userList} />} />
        <Route path="/ai-tools" element={<AITools />} />
        <Route path="/ai-request" element={<AIRequest />} />
        <Route path="/ai-addcontent" element={<AddAIContent />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/users/add" element={<AddUser />} />
      </Routes>
      
      {/* <UserPic />
      <Counter3 />
      <button onClick={() => setShow(true)}>Start</button>
      <button onClick={() => setShow(false)}>Stop</button>
      {show ? <Timer /> : null}

      <AIQuote />
      <AIGenerator />
      <SlideImage /> */}
    </div>
  );
}

export default App;
