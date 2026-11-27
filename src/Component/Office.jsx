import { useState } from "react";
import axios from "axios";
import LibraryButton from "./LibraryButton";

function Office() {
    const [officeName, setOfficeName] = useState("");
    const [officeNumber, setOfficeNumber] = useState("");

    const [deleteNumber, setDeleteNumber] = useState("")

    async function saveOffice() {
        try{
                const response = await axios.post("/api/offices/save", {
                name: officeName,
                officeNumber: officeNumber
            });
            if (response.status == 201) {
               alert("Saved successfully!"); 
            }else {
                alert("Office is not saved.");
            }
        } catch (error) {
            
            alert("This is the error :" + error);
        }
       
    }
    
    async function deleteOffice() {
        
        try{
            const response = await axios.delete(`/api/offices/deleteByNumber/${deleteNumber}`);

            console.log("Delete Response: ", response);

        if (response.status == 200) {
            alert("Deleted successfully!");
        }else {
            alert("Office is not deleted.");
        }
        } catch (error) {
            alert("This is the error :" + error);
        }
        
    }
    return (
        <div>
        <div>
            <h1>SAVE OFFICE</h1>
            <label> OFFICE NAME:</label><input type='text'
            onChange={e=>setOfficeName(e.target.value)}/> <br/>
            <label> OFFICE NUMBER:</label><input type='text'
            onChange={e=> setOfficeNumber(e.target.value)}/> 
            <LibraryButton buttonAction={saveOffice} buttonLabel ="SAVE" />
            
            <h1>DELETE OFFICE</h1>
            <label> Office Number:</label><input type='text'
            onChange={e=> setDeleteNumber(e.target.value)}/><br/>
            <LibraryButton buttonAction={deleteOffice} buttonLabel ="DELETE" />
        </div>
     </div>   
    );
    
}
       


export default Office;
