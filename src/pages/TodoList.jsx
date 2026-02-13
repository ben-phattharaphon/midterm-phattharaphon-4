import axios from "axios";
import React, { use, useEffect, useState } from "react";

function TodoList() {
  const [tododata, setToDoData] = useState([]);
  const [newlist, setNewList] = useState("");

  async function fetchData() {
    const fetchData = await axios.get(
      "https://drive-accessible-pictures-send.trycloudflare.com/todos/4",
    );
    // const
    console.log(fetchData.data);

    setToDoData(fetchData.data);
  }
  useEffect(() => {
    fetchData();
  }, []);

  const hdlChange = (e) => {
    console.log(e.target.value);
    setNewList(e.target.value);
  };

  const addData = async () => {
    const addData2 = await axios.post(
      "https://drive-accessible-pictures-send.trycloudflare.com/todos/4",
      { content: newlist },
    );
    setToDoData((prv) => [...prv, addData2.data]);
    console.log(addData2);
  };

  const delData = async (e, id) => {
    const delData2 = await axios.delete(
      `https://drive-accessible-pictures-send.trycloudflare.com/todos/4/${id}`,
      { content: newlist },
    );
    fetchData();
    console.log(delData2);
  };

  return (
    <div className=" flex justify-center ">
      <div className=" bg-amber-500 border border-amber-300 p-15 m-5 rounded-2xl">
        <h1 className="text-2xl font-bold p-2">My Todo</h1>
        <input
          onChange={hdlChange}
          type="text"
          className="border border-amber-400 bg-white p-1.5 w-70 rounded-xl"
          placeholder="new task"
        />
        <button
          onClick={addData}
          className=" bg-amber-300 border border-amber-300 p-1.5 rounded-2xl w-20"
        >
          Add
        </button>
        <div className="flex flex-col gap-1.5 p-1">
          {tododata.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center gap-8"
            >
              <input type="checkbox" className="w-4" />
              {item.content}
              <div>
                <button className="bg-amber-300 border border-amber-200 p-2 rounded-2xl m-1.5">
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    delData(e, item.id);
                  }}
                  className="bg-amber-300 border border-amber-200 p-2 rounded-2xl"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TodoList;
