import "./App.css";

function App() {
  async function fetchImages() {
    const url =
      "https://api.nasa.gov/planetary/apod?api_key=bJ9Ahbt3lQJlb47sAaD4G2bwtHQSgHKr1rTZhIdR";

    // wait for the fetch to complete
    const res = await fetch(url);

    // wait for the response to be converted to JSON
    const data = await res.json();

    // now data is the actual JSON object
    console.log(data.url); // image URL
    console.log(data.explanation); // description

    // update the DOM (or React state)
    document.getElementById("apod-image").src = data.url;
    document.getElementById("description-of-image").innerText =
      data.explanation;
  }
  return (
    <div>
      <header>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg"
          alt="NASA Logo"
        />
        <h2>National Aeronautics and Space Administration</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#news">News</a>
          <a href="#missions">Missions</a>
          <a href="#images">Images</a>
          <a href="#about">About</a>
        </nav>
      </header>
      <main>
        <h1 id="home">Astronomy Picture of the Day</h1>

        <div id="description-of-image" className="description-of-image"></div>

        <div id="image" className="image-of-the-day">
          <img id="apod-image" width="800px" />

          <button id="image-of-the-day" onClick={fetchImages}>
            Load
          </button>
        </div>

        <div id="images" className="gallery">
          <img
            className="img"
            src="http://eoimages.gsfc.nasa.gov/images/imagerecords/0/885/modis_wonderglobe_lrg.jpg"
            alt="earth"
          />
          <img
            className="img"
            src="https://rare-gallery.com/uploads/posts/984421-NASA-space-Pacific-Ocean-ISS-Earth.jpg"
            alt="satellite"
          />
          <img
            className="img"
            src="http://cdn.wallpapersafari.com/19/69/BQwVA1.jpg"
            alt="galaxy"
          />
          <img
            className="img"
            src="https://i.inews.co.uk/content/uploads/2017/12/ISS050-E-66285.jpg"
            alt="space-station"
          />
          <img
            className="img"
            src="https://wallup.net/wp-content/uploads/2016/01/272026-galaxy-space-NASA.jpg"
            alt="mars"
          />
          <img
            className="img"
            src="https://tse4.mm.bing.net/th/id/OIP.fnUS2Gy85c0229uDZZLZ5wHaE7?pid=Api&P=0&h=180"
            alt="space-station"
          />
          <img
            className="img"
            src="https://i.pinimg.com/originals/04/22/3e/04223e5b6df04e926166b6a29888d799.jpg"
            alt="full-moon"
          />
          <img
            className="img"
            src="https://cdn.abcotvs.com/dip/images/6320119_071620-cc-sun-high-res-img.png"
            alt="sun"
          />
          <img
            className="img"
            src="https://media.cnn.com/api/v1/images/stellar/prod/220802110622-james-webb-cartwheel-galaxy-0802-crop.jpg?c=original&q=h_618,c_fill"
            alt="nebulea"
          />
        </div>
      </main>

      <footer id="about">
        <p>&copy; 2025 NASA — National Aeronautics and Space Administration</p>
        <p>Explore the universe and discover our home planet.</p>
      </footer>
    </div>
  );
}

export default App;
