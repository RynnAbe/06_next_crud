"use client"
import React from 'react'
import UserList from '@/components/UserList'

export default function page() {
  return (
    <div>
      <h1>Users</h1>
      <a href='/users/create'>Create User</a>
      <UserList />
    </div>
  )
}
