import React, { useState, useEffect } from "react";
import { Camera, Search, Trash2, Edit3, Image as ImageIcon, Menu, X } from "lucide-react";
import axios from "axios";

const AIImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const API_URL = import.meta.env.VITE_AIImageGenerator_API || "http://localhost:5000/api/ai-images/generate";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("imageHistory")) || [];
    setHistory(saved);
  }, []);

  const saveHistory = (newImage) => {
    const updated = [newImage, ...history];
    setHistory(updated);
    localStorage.setItem("imageHistory", JSON.stringify(updated));
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return alert("Enter a prompt!");
    setLoading(true);
    try {
      const { data } = await axios.post(API_URL, { prompt });
      const img = {
        id: Date.now(),
        prompt,
        imageUrl: data.data.imageUrl,
        name: `Image_${history.length + 1}`,
        createdAt: new Date().toLocaleString(),
      };
      setImage(img.imageUrl);
      saveHistory(img);
      setPrompt("");
    } catch (err) {
      console.error(err);
      alert("Error generating image.");
    } finally {
      setLoading(false);
    }
  };

  const renameImage = (id) => {
    const newName = prompt("Enter new name:");
    if (!newName) return;
    const updated = history.map((item) => (item.id === id ? { ...item, name: newName } : item));
    setHistory(updated);
    localStorage.setItem("imageHistory", JSON.stringify(updated));
  };

  const deleteImage = (id) => {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem("imageHistory", JSON.stringify(updated));
  };

  const filteredHistory = history.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-r from-indigo-500 to-pink-500 text-white transition-all">
      {/* Sidebar */}
      <div className={`fixed md:relative top-0 left-0 z-30 h-full w-80 bg-black/40 backdrop-blur-md p-4 border-r border-white/20 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold flex items-center gap-2"><ImageIcon /> History</h2>
          <button className="md:hidden p-1 bg-white/10 rounded-md hover:bg-white/20" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-2.5 text-gray-300" size={18} />
          <input type="text" placeholder="Search images..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 py-2 bg-white/10 text-white rounded-md border-none focus:ring-2 focus:ring-pink-400 placeholder-gray-300" />
        </div>
        <div className="space-y-3 overflow-y-auto h-[100vh] scrollbar-thin scrollbar-thumb-pink-400 scrollbar-track-white/10">
          {filteredHistory.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white/10 hover:bg-white/20 rounded-md p-2 cursor-pointer transition-all shadow-sm" onClick={() => setImage(item.imageUrl)}>
              <div>
                <p className="font-semibold truncate">{item.name}</p>
                <p className="text-xs text-gray-300">{item.createdAt}</p>
              </div>
              <div className="flex gap-2">
                <Edit3 className="cursor-pointer hover:text-green-400" size={18} onClick={(e) => { e.stopPropagation(); renameImage(item.id); }} />
                <Trash2 className="cursor-pointer hover:text-red-400" size={18} onClick={(e) => { e.stopPropagation(); deleteImage(item.id); }} />
              </div>
            </div>
          ))}
          {filteredHistory.length === 0 && <p className="text-gray-300 text-center mt-10">No images found</p>}
        </div>
      </div>

      {/* Sidebar Toggle Button */}
      {!sidebarOpen && <button className="fixed top-4 left-4 p-2 bg-white/10 rounded-md z-40 hover:bg-white/20 md:hidden" onClick={() => setSidebarOpen(true)}><Menu size={24} /></button>}

      {/* Main Area */}
      <div className="flex-1 flex flex-col items-center justify-start md:justify-center p-6 md:ml-80 mt-16 md:mt-0 transition-all">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-white drop-shadow-lg">AI Image Generator</h1>
        <div className="flex flex-col md:flex-row gap-3 mb-6 w-full max-w-2xl">
          <input type="text" placeholder="Enter your creative prompt..." value={prompt} onChange={(e) => setPrompt(e.target.value)} className="flex-1 px-4 py-3 bg-white/20 text-white rounded-md border-none focus:ring-2 focus:ring-pink-400 placeholder-gray-200 transition-all" />
          <button onClick={handleGenerate} disabled={loading} className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-md shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">{loading ? "Generating..." : "Generate"}</button>
          <button onClick={() => alert("📸 Open Camera feature coming soon!")} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-md shadow-lg transition-all flex items-center justify-center"><Camera size={18} /></button>
        </div>
        {image && <div className="bg-white/10 p-4 rounded-2xl shadow-xl mt-6 max-w-md w-full"><img src={image} alt="Generated" className="w-full rounded-xl shadow-lg border border-white/20" /></div>}
      </div>
    </div>
  );
};

export default AIImageGenerator;
