import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function RowBuilder() {
  const [rows, setRows] = useState([{ id: 1, skill: '', level: '' }]);

  const addRow = () => {
    const newId = rows.length > 0 ? rows[rows.length - 1].id + 1 : 1;
    setRows([...rows, { id: newId, skill: '', level: '' }]);
  };

  const removeRow = (id) => {
    setRows(rows.filter(r => r.id !== id));
  };

  const handleChange = (id, field, val) => {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: val } : r));
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Dynamic Skill Builder</h2>
        <button onClick={addRow} className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition">
          <Plus size={18} /> Add Row
        </button>
      </div>

      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.id} className="flex gap-4 items-center animate-in slide-in-from-left-5 duration-300">
             <div className="flex-1">
                <input 
                  placeholder="Skill Name (e.g. React)" 
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={row.skill}
                  onChange={(e) => handleChange(row.id, 'skill', e.target.value)}
                />
             </div>
             <div className="flex-1">
                <select 
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  value={row.level}
                  onChange={(e) => handleChange(row.id, 'level', e.target.value)}
                >
                  <option value="">Select Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Expert">Expert</option>
                </select>
             </div>
             <button 
                onClick={() => removeRow(row.id)}
                className="p-3 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition"
             >
                <Trash2 size={20} />
             </button>
          </div>
        ))}
        {rows.length === 0 && <p className="text-center text-gray-400 py-8">No rows added. Click "Add Row" to start.</p>}
      </div>
    </div>
  );
}