'use client'

import React, { useState } from 'react'

export default function UserForm() {
    const [form, setForm] = useState({
        fname: '',
        lname: '',
        username: '',
        password: '',
        email: '',
        avatar: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('https://www.melivecode.com/api/users', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        const data = await res.json();
        if (res.ok && data.status === 'ok') {
            alert("User Created.")
            window.location.href = "/users";
        } else {
            alert(data.message)
        }
    }

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '20px' }}>Create New User</h2>
                <form onSubmit={handleSubmit}>
                    <div style={gridStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>First Name</label>
                            <input name='fname' type='text' placeholder='John' onChange={handleChange} required style={inputStyle} />
                        </div>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Last Name</label>
                            <input name='lname' type='text' placeholder='Doe' onChange={handleChange} required style={inputStyle} />
                        </div>
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Username</label>
                        <input name='username' type='text' placeholder='johndoe123' onChange={handleChange} required style={inputStyle} />
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Email Address</label>
                        <input name='email' type='email' placeholder='john@example.com' onChange={handleChange} required style={inputStyle} />
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Password</label>
                        <input name='password' type='password' placeholder='••••••••' onChange={handleChange} required style={inputStyle} />
                    </div>

                    <div style={inputGroupStyle}>
                        <label style={labelStyle}>Avatar URL</label>
                        <input name='avatar' type='text' placeholder='https://image.com/photo.jpg' onChange={handleChange} required style={inputStyle} />
                    </div>

                    <button type='submit' style={buttonStyle}>
                        Create User
                    </button>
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
    backgroundColor: '#f4f7f6',
    padding: '20px'
};

const cardStyle = {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '500px'
};

const gridStyle = {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px'
};

const inputGroupStyle = {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
};

const labelStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#555',
    marginBottom: '5px'
};

const inputStyle = {
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s'
};

const buttonStyle = {
    width: '100%',
    padding: '14px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background-color 0.2s'
};