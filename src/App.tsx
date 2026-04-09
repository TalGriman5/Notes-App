import './App.css'

interface Note {
  id: number;
  title: string;
  author: string;
  content: string;
  author_email?: string;
}

function App() {
  const tempNotes: Note[] = [
    {
      id: 1,
      title: "בדיקה ראשונה",
      author: "מור",
      content: "זהו פתק זמני כדי לראות שהכל עובד."
    },
    {
      id: 2,
      title: "בדיקה שנייה",
      author: "טל",
      content: "גם אני מופיעה על המסך!"
    }
  ];
  return (
    <div>
      <h1>My Notes App</h1>
      {tempNotes.map((note) => (
        <div className="note" id={note.id.toString()} key={note.id}>
          <h2>{note.title}</h2>
          <small>By {note.author}</small>
          <br />
          {note.content}
        </div>
      ))}
    </div>
  )
}

export default App