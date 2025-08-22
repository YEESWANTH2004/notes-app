import React from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { db } from "../lib/firebase"
import { collection, addDoc, serverTimestamp} from "firebase/firestore";
import { toast } from "react-hot-toast";

const Noteform = () => {
  const [note, setNote] = React.useState("");
  const [loading, setLoading] = React.useState(false);


  const hansleSubmit = async () => {
    if (note.trim() === "") {
      toast.error("Note cannot be empty");
      return;
    }
    else{
       setLoading(true);

    await addDoc(collection(db, "notes"), {
      text: note,
      createdAt: serverTimestamp(), 
    });
    console.log("Note submitted:", note);
    setNote("");
    setLoading(false);
    toast.success("Note added successfully");
    }
   
  };

  return (
    <div className="space-y-2 ">
      <Input placeholder="Type Your note" value={note} 
      onChange={(e) => setNote(e.target.value)} 
      maxLength={50} />

      <div className="flex justify-between text-xs text-gray-500">
        <span>{note.length}/50</span>
      </div>

      <Button className="w-full hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded" onClick={hansleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Save Note"}
      </Button>
    </div>
  );
};

export default Noteform;
