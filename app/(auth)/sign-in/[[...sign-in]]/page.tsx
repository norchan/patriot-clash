import type { Metadata } from 'next'
import { SignIn } from '@clerk/nextjs'

export const metadata: Metadata = {
  title: { absolute: 'Sign in — PoliticsGo' },
  openGraph: { url: '/sign-in', title: 'Sign in — PoliticsGo' },
}

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <SignIn />
    </div>
  )
}