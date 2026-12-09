import { useEffect, useState } from 'react'
import PictureCard from './components/PictureCard.jsx'
import PictureForm from './components/PictureForm.jsx'
import './styles.css'

const STORAGE_KEY = 'pictureGallery'

async function fetchPictures() {
  const response = await fetch('https://jsonplaceholder.typicode.com/photos')
  const data = await response.json()
  return data.slice(0, 20)
}

function loadSavedPictures() {
  const savedPictures = localStorage.getItem(STORAGE_KEY)

  if (!savedPictures) {
    return null
  }

  try {
    const parsedPictures = JSON.parse(savedPictures)
    if (Array.isArray(parsedPictures)) {
      return parsedPictures
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }

  return null
}

function App() {
  const [pictures, setPictures] = useState(() => loadSavedPictures() || [])
  const [loading, setLoading] = useState(() => loadSavedPictures() === null)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedPicture, setSelectedPicture] = useState(null)

  useEffect(() => {
    const savedPictures = loadSavedPictures()

    if (savedPictures !== null) {
      return
    }

    let ignore = false

    async function loadInitialPictures() {
      try {
        const initialPictures = await fetchPictures()
        if (!ignore) {
          setPictures(initialPictures)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPictures))
        }
      } catch {
        if (!ignore) {
          setErrorMessage('Could not load pictures. Please try again.')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadInitialPictures()

    return () => {
      ignore = true
    }
  }, [])

  function savePictures(nextPictures) {
    setPictures(nextPictures)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPictures))
  }

  function openAddForm() {
    setSelectedPicture(null)
    setSuccessMessage('')
    setIsFormOpen(true)
  }

  function openEditForm(picture) {
    setSelectedPicture(picture)
    setSuccessMessage('')
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setSelectedPicture(null)
  }

  function handleSave(formData) {
    if (selectedPicture) {
      const updatedPictures = pictures.map((picture) =>
        picture.id === selectedPicture.id ? { ...picture, ...formData } : picture,
      )
      savePictures(updatedPictures)
      setSuccessMessage('Picture updated successfully.')
    } else {
      const newPicture = {
        id: Date.now(),
        albumId: 0,
        ...formData,
      }
      savePictures([newPicture, ...pictures])
      setSuccessMessage('Picture added successfully.')
    }

    closeForm()
  }

  function handleDelete(picture) {
    const shouldDelete = window.confirm('Confirm deleting this')

    if (shouldDelete) {
      const remainingPictures = pictures.filter((item) => item.id !== picture.id)
      savePictures(remainingPictures)
      setSuccessMessage('')
    }
  }

  return (
    <main className="app">
      <header className="page-header">
        <h1>Picture Gallery</h1>
        <button className="add-btn" type="button" onClick={openAddForm}>
          Add Picture
        </button>
      </header>

      {successMessage && <p className="success-message">{successMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      {loading && <p className="status-message">Loading pictures...</p>}

      {isFormOpen && (
        <PictureForm
          key={selectedPicture ? selectedPicture.id : 'add'}
          selectedPicture={selectedPicture}
          onSave={handleSave}
          onCancel={closeForm}
        />
      )}

      {!loading && pictures.length === 0 && (
        <p className="empty-message">No pictures in the gallery.</p>
      )}

      {!loading && pictures.length > 0 && (
        <section className="picture-grid" aria-label="Picture gallery">
          {pictures.map((picture) => (
            <PictureCard
              key={picture.id}
              picture={picture}
              onEdit={openEditForm}
              onDelete={handleDelete}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default App
