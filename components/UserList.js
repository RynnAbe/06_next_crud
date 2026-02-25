"use client"
import React, { useState, useEffect } from 'react'

export default function UserList() {
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const handleDelete = async (id) => {
        if (!confirm(`Delete User ID: ${id}`)) return
        const res = await fetch(`https://melivecode.com/api/users/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await res.json();
        if (res.ok && data.status === 'ok') {
            alert(`User with ID ${id} deleted.`);
            // Optimization: Instead of reloading the page, filter the state
            setUsers(users.filter(user => user.id !== id));
        } else {
            alert(data.message);
        }
    }

    useEffect(() => {
        setLoading(true);
        let url = `https://www.melivecode.com/api/users`;
        if (query) url = `${url}?search=${query}`
        fetch(url)
            .then((res) => res.json())
            .then((json) => {
                setUsers(json);
                setLoading(false);
            })
    }, [query]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            {/* Search Section: Center Aligned */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
                <input
                    type='text'
                    placeholder='Search user...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
                <button onClick={() => setQuery(search)} style={{ cursor: 'pointer' }}>🔎</button>
                <button onClick={() => { setSearch(""); setQuery(""); }} style={{ cursor: 'pointer' }}>Reset</button>
            </div>

            {/* Grid/Box Container */}
            <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'center', 
                gap: '20px' 
            }}>
                {users.map((u) => (
                    <div key={u.id} style={{
                        border: '1px solid #ddd',
                        borderRadius: '12px',
                        padding: '20px',
                        width: '250px',
                        textAlign: 'center',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        backgroundColor: '#fff'
                    }}>
                        <img 
                            src={u.avatar} 
                            alt={u.fname} 
                            style={{ width: '80px', height: '80px', borderRadius: '50%', marginBottom: '10px', objectFit: 'cover' }} 
                        />
                        <h3 style={{ margin: '10px 0 5px 0' }}>{u.fname} {u.lname}</h3>
                        <p style={{ color: '#666', fontSize: '14px' }}>@{u.username}</p>
                        
                        <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                            <a href={`/users/${u.id}`} style={actionLinkStyle}>View</a>
                            <a href={`/users/${u.id}/edit`} style={{ ...actionLinkStyle, backgroundColor: '#f0ad4e' }}>Edit</a>
                            <button 
                                onClick={() => handleDelete(u.id)} 
                                style={{ ...actionLinkStyle, backgroundColor: '#d9534f', border: 'none', cursor: 'pointer' }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// Simple reusable style for buttons/links
const actionLinkStyle = {
    textDecoration: 'none',
    color: 'white',
    backgroundColor: '#0275d8',
    padding: '5px 10px',
    borderRadius: '4px',
    fontSize: '12px'
}