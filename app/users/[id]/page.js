"use client"
import React from 'react'
import UserDetails from '@/components/UserDetails';
import { useParams } from 'next/navigation'

export default function page() {
  const { id } = useParams();
  return (
    <div>
      <UserDetails id={id} />
    </div>
  )
}
