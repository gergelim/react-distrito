function ArticleGrid() {
  const artigos = [1,2,3,4,5]

  return (
    <section className="article-grid">
      {artigos.map((item) => (
        <div className="card" key={item}>
          <div className="img-placeholder"></div>
          <button>Ler</button>
        </div>
      ))}
    </section>
  )
}

export default ArticleGrid