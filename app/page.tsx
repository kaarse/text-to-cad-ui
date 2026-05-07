'use client'

import { useState } from 'react'

import Viewer from '@/components/Viewer'

export default function Home() {

  const [text, setText] = useState('')

  const [loading, setLoading] = useState(false)

  const [result, setResult] = useState<any>(null)

  async function generateCAD() {

    setLoading(true)

    setResult(null)

    try {

      const res = await fetch(

        'https://kunalaarse111--text-to-cad-infer.modal.run',

        {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            text
          })
        }
      )

      if (!res.ok) {

        throw new Error('Backend failed')
      }

      const data = await res.json()

      // --------------------------------
      // BASE64 -> STL URL
      // --------------------------------

      const byteCharacters = atob(
        data.stl_base64
      )

      const byteNumbers = new Array(
        byteCharacters.length
      )

      for (
        let i = 0;
        i < byteCharacters.length;
        i++
      ) {

        byteNumbers[i] =
          byteCharacters.charCodeAt(i)
      }

      const byteArray = new Uint8Array(
        byteNumbers
      )

      const blob = new Blob(

        [byteArray],

        { type: 'model/stl' }
      )

      const stlUrl = URL.createObjectURL(
        blob
      )

      data.stlUrl = stlUrl

      setResult(data)

    } catch(err) {

      console.log(err)

      alert('Backend error')
    }

    setLoading(false)
  }

  return (

    <main className='min-h-screen bg-gray-100 p-10'>

      <h1 className='text-5xl font-bold mb-10'>
        Text to CAD
      </h1>

      <div className='flex gap-4'>

        <input

          value={text}

          onChange={(e)=>setText(e.target.value)}

          placeholder='Describe CAD model...'

          className='flex-1 p-4 rounded-xl border bg-white text-black'
        />

        <button

          disabled={loading}

          onClick={generateCAD}

          className='bg-black text-white px-6 rounded-xl'
        >
          Generate
        </button>

      </div>

      {loading && (

        <p className='mt-6 text-xl'>
          Generating CAD...
        </p>
      )}

      {result && (

        <div className='mt-10'>

          <h2 className='text-2xl font-bold mb-4'>
            Prediction
          </h2>

          <pre className='bg-white p-6 rounded-2xl overflow-auto text-black'>
            {JSON.stringify(result.label, null, 2)}
          </pre>

          {/* VIEWER */}

          {result.stlUrl && (

            <Viewer
              stlUrl={result.stlUrl}
            />
          )}

          {/* DOWNLOAD */}

          <a

            href={result.stlUrl}

            download='model.stl'

            className='inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl'
          >
            Download STL
          </a>

        </div>
      )}

    </main>
  )
}