import Header from "../components/Header"
import Footer from "../components/Footer"
import NewsCard from "../components/NewsCard"
import PreviousEditions from "../components/PreviousEditions"

function Home({ setMenuOpen }) {
  return (
    <>
      <Header setMenuOpen={setMenuOpen} />

      <main className="container">

        {/* MANCHETE PRINCIPAL */}
        <section className="hero">

  <div className="hero-main">
    <span className="categoria">
      Protagonismo Estudantil
    </span>

    <h2>
      Estudantes conquistam Ouro em olimpíadas.
    </h2>

    <p>
      Com direito a pódio, os estudantes enfrentaram uma prova desafiadora e fizeram história.
    </p>

  </div>

</section>

        {/* MATÉRIAS EM DESTAQUE */}
        <h2 className="section-title">
          Matérias em Destaque
        </h2>

        <section className="featured-grid">

          <NewsCard
            title="Cultura urbana cresce nas periferias"
            subtitle="Movimentos locais ganham destaque nacional."
            image="https://picsum.photos/400/300?1"
          />

          <NewsCard
            title="Economia regional em transformação"
            subtitle="Novos polos industriais surgem."
            image="https://picsum.photos/400/300?2"
          />

          <NewsCard
            title="Economia regional em transformação"
            subtitle="Novos polos industriais surgem."
            image="https://picsum.photos/400/300?2"
          />

          <NewsCard
            title="Economia regional em transformação"
            subtitle="Novos polos industriais surgem."
            image="https://picsum.photos/400/300?2"
          />

          <NewsCard
            title="Economia regional em transformação"
            subtitle="Novos polos industriais surgem."
            image="https://picsum.photos/400/300?2"
          />

          <NewsCard
            title="Economia regional em transformação"
            subtitle="Novos polos industriais surgem."
            image="https://picsum.photos/400/300?2"
          />

          <NewsCard
            title="Tecnologia nas escolas públicas"
            subtitle="Projetos digitais mudam o ensino."
            image="https://picsum.photos/400/300?3"
          />

          <NewsCard
            title="Arte independente ganha espaço"
            subtitle="Festivais locais atraem público jovem."
            image="https://picsum.photos/400/300?4"
          />
        </section>
      </main>
      <PreviousEditions />
      <Footer />
    </>
  )
}

export default Home