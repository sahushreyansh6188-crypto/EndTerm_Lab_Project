function PictureCard({ picture, onEdit, onDelete }) {
  return (
    <div className="cards">
      <img
        src={picture.url || picture.thumbnailUrl}
        alt={picture.title}
        onError={(event) => {
          event.currentTarget.src = 'https://placehold.co/600x400/e5e7eb/4b5563?text=Picture'
        }}
      />
      <div className="card-body">
        <h2>{picture.title}</h2>
        <div className="card-btn">
          <button className="edit-btn" type="button" onClick={() => onEdit(picture)}>
            Edit
          </button>
          <button className="delete-btn" type="button" onClick={() => onDelete(picture)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default PictureCard
