import { useState, useEffect } from "react";
import axios from "axios";

function OfficeList() {
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editNumber, setEditNumber] = useState("");

    useEffect(() => {
        loadOffices();
    }, []);

    async function loadOffices() {
        try {
            const response = await axios.get("http://localhost:8084/api/offices");
            setOffices(response.data);
        } catch (error) {
            alert("This is the error :" + error);
        }
    }

    async function deleteOffice(id) {
        try {
            const response = await axios.delete(`http://localhost:8084/api/offices/delete/${id}`);
            if (response.status === 200) {
                alert("Deleted successfully!");
                loadOffices();
            }
        } catch (error) {
            alert("This is the error :" + error);
        }
    }

    function startEdit(office) {
        setEditingId(office.id);
        setEditName(office.name);
        setEditNumber(office.officeNumber);
    }

    async function updateOffice(id) {
        try {
            const response = await axios.put(`http://localhost:8084/api/offices/update/${id}`, {
                name: editName,
                officeNumber: editNumber
            });
            if (response.status === 200) {
                alert("Updated successfully!");
                setEditingId(null);
                loadOffices();
            }
        } catch (error) {
            alert("This is the error :" + error);
        }
    }

    const filteredOffices = offices.filter((office) =>
        office.name.toLowerCase().includes(search.toLowerCase()) ||
        office.officeNumber.toString().includes(search)
    );

    return (
        <div>
            <h1>OFFICE LIST</h1>
            <label> Search:</label>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} /> <br /> <br />

            <table border="1">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Number</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOffices.map((office) => (
                        <tr key={office.id}>
                            {editingId === office.id ? (
                                <>
                                    <td><input value={editName} onChange={(e) => setEditName(e.target.value)} /></td>
                                    <td><input value={editNumber} onChange={(e) => setEditNumber(e.target.value)} /></td>
                                    <td>
                                        <button onClick={() => updateOffice(office.id)}>Save</button>
                                        <button onClick={() => setEditingId(null)}>Cancel</button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{office.name}</td>
                                    <td>{office.officeNumber}</td>
                                    <td>
                                        <button onClick={() => deleteOffice(office.id)}>Delete</button>
                                        <button onClick={() => startEdit(office)}>Update</button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default OfficeList;