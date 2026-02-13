import axios from "axios";
import React, { use, useEffect, useState } from "react";

function TodoList() {
  const [tododata, setToDoDaTa] = useState([]);

  async function fetchData() {
    const fetchData = await axios.get(
      "https://drive-accessible-pictures-send.trycloudflare.com/todos/4",
    );
    console.log(fetchData.data);
  }
  useEffect(() => {
    fetchData();
  }, []);

  const addToDoList = (id) => {
    const newList = tododata.findIndex((tododata) => {
      return tododata.id === id;
    });
    console.log(newList);
  };

  return (
    <div className="border border-amber-300 flex justify-center ">
      <h1>My Todo</h1>
      <input type="text" className="" />
      <button onClick={addToDoList} className="border border-amber-300">
        Add
      </button>
      <form action="">
        <input type="checkbox" />
      </form>
    </div>
  );
}

export default TodoList;
