import dynamic from 'next/dynamic'
import { Hero } from '@/app/components/sections/Hero'

const Demo = dynamic(() => import('@/app/components/sections/Demo').then(m => m.Demo))
const HowItWorks = dynamic(() => import('@/app/components/sections/HowItWorks').then(m => m.HowItWorks))
const Ecosystem = dynamic(() => import('@/app/components/sections/Ecosystem').then(m => m.Ecosystem))
const Differentials = dynamic(() => import('@/app/components/sections/Differentials').then(m => m.Differentials))
const ForWho = dynamic(() => import('@/app/components/sections/ForWho').then(m => m.ForWho))
const Authority = dynamic(() => import('@/app/components/sections/Authority').then(m => m.Authority))
const FAQ = dynamic(() => import('@/app/components/sections/FAQ').then(m => m.FAQ))
const FinalCTA = dynamic(() => import('@/app/components/sections/FinalCTA').then(m => m.FinalCTA))

export default function Home() {
  return (
    <>
      <Hero />
      <Demo />
      <HowItWorks />
      <Ecosystem />
      <Differentials />
      <ForWho />
      <Authority />
      <FAQ />
      <FinalCTA />
    </>
  )
}
