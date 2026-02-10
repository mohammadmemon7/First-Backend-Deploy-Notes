import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setnotes] = useState([
    {
      title: "Test title 1",
      desc: "Test Desc 1",
    },
    {
      title: "Test title 2",
      desc: "Test Desc 2",
    },
    {
      title: "Test title 3",
      desc: "Test Desc 3",
    },
    {
      title: "Test title 3",
      desc: "Test Desc 3",
    },
  ]);

  function fetchNotes() {
    axios.get("https://first-backend-deploy-notes-2.onrender.com/api/notes").then((res) => {
      console.log(res.data);
      setnotes(res.data.notes);
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { title, desc } = e.target.elements;
    console.log(title.value, desc.value);

    axios
      .post("https://first-backend-deploy-notes-2.onrender.com/api/notes", {
        title: title.value,
        desc: desc.value,
      })
      .then((res) => {
        console.log(res.data);
        fetchNotes();
      });
  }

  function handleDelete(id) {
    console.log(id);
    axios.delete(`https://first-backend-deploy-notes-2.onrender.com/api/notes/${id}`).then((res) => {
      console.log(res.data);
      fetchNotes();
    });
  }

  function handleDescUpdateSubmit(e, id) {
    e.preventDefault();
    let { desc } = e.target.elements;
    // console.log(id);
    // console.log(desc);
    axios
      .patch(`https://first-backend-deploy-notes-2.onrender.com/api/notes/${id}`, {
        desc: desc.value,
      })
      .then((res) => {
        console.log(res.data);
        fetchNotes();
      });
  }

  useEffect(() => {
    fetchNotes();
  }, []);
  return (
    <>
      <form className="note-create-form" onSubmit={(e) => handleSubmit(e)}>
        <input type="text" name="title" placeholder="Enter Text"></input>
        <input type="text" name="desc" placeholder="Desc"></input>
        <button>Create Note</button>
      </form>

      <div className="notes">
        {notes.map((note) => {
          return (
            <div className="note">
              <h1>{note.title}</h1>
              <p>{note.desc}</p>
              <button
                onClick={() => {
                  handleDelete(note._id);
                }}
              >
                Delete Note
              </button>
              <form
                onSubmit={(e) => {
                  handleDescUpdateSubmit(e, note._id);
                }}
              >
                <input
                  type="text"
                  placeholder="Enter New Desc"
                  name="desc"
                ></input>
                <button>Update desc</button>
              </form>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default App;
