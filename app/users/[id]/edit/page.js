"use client"
import React from 'react'
import { useParams } from 'next/navigation'
import UserEditForm from '@/components/UserEditForm'

export default function page() {
  const { id } = useParams();
  return (
    <div>
      <UserEditForm id={id} />
    </div>
  )
}
