'use client'
import React, { useState, useEffect } from 'react'

export default function UserEditForm({ id }) {
    const [form, setForm] = useState({
        fname: '', lname: '', username: '',
        email: '', avatar: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://melivecode.com/api/users/${id}`)
            .then(res => res.json())
            .then(json => {
                if (json.user) {
                    setForm(json.user);
                }
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch(`https://melivecode.com/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        })
        const data = await res.json()
        if (res.ok && data.status === 'ok') {
            alert('User updated.');
            window.location.href = '/users';
        } else {
            alert(data.message);
        }
    }

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '10px' }}>Edit User</h2>
                <p style={{ textAlign: 'center', color: '#888', marginBottom: '25px', fontSize: '14px' }}>User ID: {id}</p>
                
                {/* Live Preview of Avatar */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                    <img 
                        src={form.avatar || 'https://via.placeholder.com/100'} 
                        alt="Preview" 
                        style={previewImageStyle} 
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/100' }}
                    />
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={gridStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>First Name</label>
                            <input name='fname' value={form.fname} onChange={handleChange} type='text' required style={inputStyle} />
                        </div>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Last Name</label>
                            <input name='lname' value={form.lname} onChange={handleChange} type='text' required style={inputStyle} />
                        </div>
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Username</label>
                        <input name='username' value={form.username} onChange={handleChange} type='text' required style={inputStyle} />
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Email</label>
                        <input name='email' value={form.email} onChange={handleChange} type='email' required style={inputStyle} />
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Avatar URL</label>
                        <input name='avatar' value={form.avatar} onChange={handleChange} type='text' required style={inputStyle} />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <button type='submit' style={saveButtonStyle}>Update User</button>
                        <button 
                            type='button' 
                            onClick={() => window.location.href = '/users'} 
                            style={cancelButtonStyle}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

// --- Styles ---

const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    padding: '20px'
};

const cardStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '450px'
};

const previewImageStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid #007bff',
    padding: '3px'
};

const gridStyle = {
    display: 'flex',
    gap: '15px'
};

const inputGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
};

const labelStyle = {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#666',
    marginBottom: '5px',
    textTransform: 'uppercase'
};

const inputStyle = {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '15px',
    outline: 'none',
    backgroundColor: '#fafafa'
};

const saveButtonStyle = {
    flex: 2,
    padding: '12px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer'
};

const cancelButtonStyle = {
    flex: 1,
    padding: '12px',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer'
};