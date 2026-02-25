"use client"
import React, { useState, useEffect } from 'react'

export default function UserDetails({ id }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch(`https://melivecode.com/api/users/${id}`)
            .then(res => res.json())
            .then(json => {
                setUser(json.user);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div style={statusMessageStyle}>Loading Profile...</div>
    if (!user) return <div style={statusMessageStyle}>User not found</div>

    return (
        <div style={containerStyle}>
            {/* Action Bar */}
            <div style={actionBarStyle}>
                <button onClick={() => window.location.href = '/users'} style={backButtonStyle}>
                    ← Back to Users
                </button>
            </div>

            <div style={profileCardStyle}>
                {/* Header/Hero Section */}
                <div style={headerStyle}>
                    <img 
                        src={user.avatar} 
                        alt={user.fname} 
                        style={avatarStyle} 
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }}
                    />
                    <h1 style={nameStyle}>{user.fname} {user.lname}</h1>
                    <span style={badgeStyle}>@{user.username}</span>
                </div>

                <hr style={dividerStyle} />

                {/* Details Section */}
                <div style={infoGridStyle}>
                    <div style={infoItemStyle}>
                        <span style={labelStyle}>Email Address</span>
                        <span style={valueStyle}>{user.email}</span>
                    </div>
                    <div style={infoItemStyle}>
                        <span style={labelStyle}>User ID</span>
                        <span style={valueStyle}>#{id}</span>
                    </div>
                </div>

                {/* Actions Section */}
                <div style={footerStyle}>
                    <button 
                        onClick={() => window.location.href = `/users/${id}/edit`} 
                        style={editButtonStyle}
                    >
                        Edit Profile
                    </button>
                </div>
            </div>
        </div>
    )
}

// --- Styles ---

const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    padding: '20px'
};

const actionBarStyle = {
    width: '100%',
    maxWidth: '450px',
    marginBottom: '15px'
};

const profileCardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
    width: '100%',
    maxWidth: '450px',
    overflow: 'hidden',
    paddingBottom: '20px'
};

const headerStyle = {
    background: 'linear-gradient(135deg, #6e8efb, #a777e3)',
    padding: '40px 20px',
    textAlign: 'center',
    color: 'white'
};

const avatarStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    border: '5px solid rgba(255,255,255,0.3)',
    marginBottom: '15px',
    objectFit: 'cover',
    backgroundColor: '#eee'
};

const nameStyle = {
    margin: '0',
    fontSize: '24px',
    fontWeight: 'bold'
};

const badgeStyle = {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    marginTop: '8px',
    display: 'inline-block'
};

const dividerStyle = {
    border: 'none',
    borderBottom: '1px solid #eee',
    margin: '0'
};

const infoGridStyle = {
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const infoItemStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
};

const labelStyle = {
    fontSize: '12px',
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    fontWeight: 'bold'
};

const valueStyle = {
    fontSize: '16px',
    color: '#333',
    fontWeight: '500'
};

const footerStyle = {
    padding: '0 30px',
    textAlign: 'center'
};

const backButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#666',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500'
};

const editButtonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.2s'
};

const statusMessageStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px',
    color: '#666'
};