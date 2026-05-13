import { useRef } from "react";
import "./PreviousEditions.css";

function PreviousEditions() {

  const trackRef = useRef(null);

  const editions = [
    {
      title: "Distrito028 — Maio",
      image: "https://picsum.photos/400/700?1"
    },
    {
      title: "Distrito028 — Abril",
      image: "https://picsum.photos/400/700?2"
    },
    {
      title: "Distrito028 — Abril",
      image: "https://picsum.photos/400/700?2"
    },
    {
      title: "Distrito028 — Abril",
      image: "https://picsum.photos/400/700?2"
    },
    {
      title: "Distrito028 — Março",
      image: "https://picsum.photos/400/700?3"
    },
    {
      title: "Distrito028 — Janeiro",
      image: "https://picsum.photos/400/700?3"
    }
  ];

  const handleMouseMove = (e) => {

    const container = e.currentTarget;
    const track = trackRef.current;

    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;

    const percentage = mouseX / rect.width;

    const maxScroll =
      track.scrollWidth - container.offsetWidth;

    /* ↓ quanto menor = menos sensível */
    const sensitivity = 0.25;

    track.style.transform =
      `translateX(-${maxScroll * percentage * sensitivity}px)`;
  };

  return (
    <section className="previous-editions">

      <h2 className="section-title">
        Edições anteriores
      </h2>

      <div
        className="carousel-wrapper"
        onMouseMove={handleMouseMove}
      >
        <div className="carousel-track" ref={trackRef}>

          {editions.map((edition, index) => (

            <div key={index} className="edition-card">

              <div
                className="edition-image"
                style={{
                  backgroundImage: `url(${edition.image})`
                }}
              />

              <p className="edition-title">
                {edition.title}
              </p>

            </div>

          ))}

        </div>
      </div>

    </section>
  );
}

export default PreviousEditions;