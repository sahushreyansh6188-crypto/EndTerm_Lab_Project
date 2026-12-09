import { useState } from 'react'

function PictureForm({ selectedPicture, onSave, onCancel }) {
  const [title, setTitle] = useState(selectedPicture ? selectedPicture.title : '')
  const [url, setUrl] = useState(
    selectedPicture ? selectedPicture.url || selectedPicture.thumbnailUrl : '',
  )
  const [errors, setErrors] = useState({})

  function isValidImageUrl(value) {
    try {
      const parsedUrl = new URL(value)
      return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
    } catch {
      return false
    }
  }

  function submitForm(e) {
    e.preventDefault()
    const nextErrors = {}

    if (title.trim() === '') {
      nextErrors.title = 'Picture name is must.'
    }

    if (url.trim() === '') {
      nextErrors.url = 'Picture URL is must.'
    } else if (!isValidImageUrl(url.trim())) {
      nextErrors.url = 'Enter valid image URL.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      onSave({
        title: title.trim(),
        url: url.trim(),
        thumbnailUrl: url.trim(),
      })
    }
  }

  return (
    <section className="form_section">
      <h2 id="form-title">{selectedPicture ? 'Edit Picture' : 'Add Picture'}</h2>
      <form onSubmit={submitForm}>
        <div className="form-group">
          <span>Picture-Name</span>
          <input
            id="picture-title" type="text" value={title} placeholder="Enter Img name"
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className="form-group">
          <span>Image-URL</span>
          <input id="picture-url" type="text" value={url} placeholder="Enter Image URL"
            onChange={(e) => setUrl(e.target.value)}
          />
          {errors.url && <p className="field-error">{errors.url}</p>}
        </div>

        <div className="form-btn">
          <button className="cancel-btn" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="save-btn" type="submit">
            {selectedPicture ? 'Update' : 'Add'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default PictureForm
