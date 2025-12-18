import { useEffect, useState } from "react";

const initialState = {
  name: "",
  type: "Machine",
  status: "Active",
  lastCleaned: ""
};

function EquipmentForm({ fetchEquipment, editingItem, setEditingItem }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingItem) {
      setFormData(editingItem);
    }
  }, [editingItem]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name) {
      alert("Name is required");
      return;
    }

    const method = editingItem ? "PUT" : "POST";
    const url = editingItem
      ? `http://localhost:5000/api/equipment/${editingItem.id}`
      : "http://localhost:5000/api/equipment";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    setFormData(initialState);
    setEditingItem(null);
    fetchEquipment();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{editingItem ? "Edit Equipment" : "Add Equipment"}</h3>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <select name="type" value={formData.type} onChange={handleChange}>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select name="status" value={formData.status} onChange={handleChange}>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input
        type="date"
        name="lastCleaned"
        value={formData.lastCleaned}
        onChange={handleChange}
      />

      <button type="submit">Save</button>
    </form>
  );
}

export default EquipmentForm;
