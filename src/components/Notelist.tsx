// import React, { use, useEffect } from 'react'
// import { db } from '@/lib/firebase'
// import { collection, onSnapshot , deleteDoc, doc } from 'firebase/firestore'



// interface Note {
//   id: string;
//   text: string;
//   // createdAt?:{
//   //   seconds: number;
//   //   nanoseconds: number;
//   // }
// }

// const Notelist = () => {

//   const [notes, setNotes] = React.useState<Note[]>([]);

//   useEffect(() => {
//     const unsubscribe = onSnapshot(collection(db, 'notes'),(snapshot) =>{
//       const notesData = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//        })) as Note[];
//       setNotes(notesData);
//     })

//     return () => unsubscribe();
//   }, []);

//   if(notes.length === 0){
//     return <p className='text-center text-gray-500 mt-4'>No notes available</p>
//   }

//   console.log(notes);

//   return (
//     <div className='grid gap-4 mt-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-2'>
//       {notes.map((note) => (
//         <div key={note.id} className='p-4 bg-white rounded-lg shadow-md mb-4'>
//           <p>{note.text}</p>
         
//         </div>
        
//       ))}

//     </div>
//   )
// }

// export default Notelist


import React, { useEffect } from 'react'
import { db } from '@/lib/firebase'
import { collection, onSnapshot, deleteDoc, doc } from 'firebase/firestore'
import { toast } from 'react-hot-toast';

interface Note {
  id: string;
  text: string;
}

const Notelist = () => {
  const [notes, setNotes] = React.useState<Note[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'notes'), (snapshot) => {
      const notesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Note[];
      setNotes(notesData);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, 'notes', id));
    toast.success('Note deleted successfully');
  };

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center mt-10">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Notes</h2>
        <p className="text-gray-500">No notes available</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Notes</h2>
      <div className={`grid gap-6  mt-4 ${notes.length === 1 ?"grid-cols-1" :"grid-cols-1 md:grid-cols-2"}`}>
        {notes.map((note) => (
          <div
            key={note.id}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between transition-transform hover:scale-105 hover:shadow-xl"
          >
            <p className="text-lg text-gray-900 mb-4 break-words">{note.text}</p>
            <button
              className="self-end px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
              onClick={() => handleDelete(note.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notelist
