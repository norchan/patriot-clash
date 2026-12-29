import type { Metadata } from 'next'
import { SignUp } from '@clerk/nextjs'

export const metadata: Metadata = {
  title: { absolute: 'Sign up — PoliticsGo' },
  openGraph: { url: '/sign-up', title: 'Sign up — PoliticsGo' },
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <SignUp />
    </div>
  )
}