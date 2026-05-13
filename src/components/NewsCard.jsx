function NewsCard({ title, subtitle, image }) {
  return (
    <div className="news-card">

      <div
        className="news-image"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div className="news-content">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>

    </div>
  )
}

export default NewsCard