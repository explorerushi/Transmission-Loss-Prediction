import Head from 'next/head'
import TransmissionLossTool from '@/components/TransmissionLossTool'

export default function Home() {
  return (
    <>
      <Head>
        <title>Transmission Loss Tool</title>
        <meta name="description" content="Transmission Loss Prediction & Sensitivity Tool" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <TransmissionLossTool />
    </>
  )
}