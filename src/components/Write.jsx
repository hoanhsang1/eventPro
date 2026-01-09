import React, {useState} from "react";
import app from "../firebaseConfig";
import { getDatabase, ref, set, push } from "firebase/database";
function Write() {
    let [inputValue,setInputValues] = useState("");

    const saveData = async() => {
        const db = getDatabase(app)
        const newDoc = push(ref(db,"sang/vui"))
        set(newDoc, {
            name:inputValue
        }).then( () => {
            console.log("success")

        }).catch((error) => {
            console.error("error".error.message);
        })
        
    }
    return (
        <div>
            <input type="text" value={inputValue}
            onChange={(e) => setInputValues(e.target.value)}
            />
            <button onClick={saveData}>Sa</button>
        </div>
    )
}

export default Write