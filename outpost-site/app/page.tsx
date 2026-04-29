import dynamic from 'next/dynamic'
import { Hero } from '@/app/components/sections/Hero'

const ForWho = dynamic(() => import('@/app/components/sections/ForWho').then(m => m.ForWho))
const Authority = dynamic(() => import('@/app/components/sections/Authority').then(m => m.Authority))
const Demo = dynamic(() => import('@/app/components/sections/Demo').then(m => m.Demo))
const HowItWorks = dynamic(() => import('@/app/components/sections/HowItWorks').then(m => m.HowItWorks))
const Differentials = dynamic(() => import('@/app/components/sections/Differentials').then(m => m.Differentials))
const FAQ = dynamic(() => import('@/app/components/sections/FAQ').then(m => m.FAQ))
const FinalCTA = dynamic(() => import('@/app/components/sections/FinalCTA').then(m => m.FinalCTA))

export default function Home() {
  return (
    <>
      <Hero />
      <ForWho />
      <Authority />
      <Demo />
      <HowItWorks />
      <Differentials />
      <FAQ />
      <FinalCTA />
    </>
  )
}
