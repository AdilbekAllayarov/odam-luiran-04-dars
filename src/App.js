import logo from './logo.svg';
import './App.css';
import wix from './WIX.svg'


function App() {
  return (
    <div>
      <header className='container'>
          <div className="header-left">
            <img src={wix} alt="" />
          </div>
          <div className='header-right'>
            <div className='icon-box'>
              <img className='icon' src="https://png.pngtree.com/png-vector/20190927/ourmid/pngtree-computer-icon-png-image_1750451.jpg" alt="" />
              <p>|</p>
              <img className='icon' src="https://png.pngtree.com/png-vector/20250806/ourmid/pngtree-simple-black-and-white-mobile-phone-icons-vector-png-image_17052063.webp" alt="" />
            </div>
            <ul>
              <li>Click edit and create your own amazing website</li>
              <li><a href="">Read more</a></li>
              <li><button>Edit this site</button></li>
            </ul>
          </div>
      </header>

      <div className='main-text'>
        <h1>Odam Luiran</h1>
        <ul>
          <li>Portfolio</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </div>

      <h2>Illustrator</h2>
      <section className='gallery'>
        <div className='image-gallery' ></div>
          <img className='img1' src="https://static.wixstatic.com/media/84770f_a9da38fc2e4145f69373a470dfdfeac7~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_a9da38fc2e4145f69373a470dfdfeac7~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_6cac899107184a3fa81b840f0207a548~mv2.webp/v1/fit/w_491,h_815,q_90/84770f_6cac899107184a3fa81b840f0207a548~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_4db6e0f29701414986d538fa21b7e35c~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_4db6e0f29701414986d538fa21b7e35c~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_7f7d118caa8847bd817f336ee0c0356a~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_7f7d118caa8847bd817f336ee0c0356a~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_31ed9fbb08ec4df68320ea9f79702450~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_31ed9fbb08ec4df68320ea9f79702450~mv2.webp" alt="" />
          <img className='img2' src="https://static.wixstatic.com/media/84770f_a85a4457d5284b209358976e4b6315fe~mv2.jpg/v1/fit/w_744,h_1448,q_90/84770f_a85a4457d5284b209358976e4b6315fe~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_d5888dbbcfe7494285c1a21c3497d94f~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_d5888dbbcfe7494285c1a21c3497d94f~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_ae82cedc6afc46328bb9791f14d96142~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_ae82cedc6afc46328bb9791f14d96142~mv2.webp" alt="" />
          <img className='img1' src="https://static.wixstatic.com/media/84770f_c7b673219a9c44089246070f35fa430a~mv2.jpg/v1/fit/w_644,h_1254,q_90/84770f_c7b673219a9c44089246070f35fa430a~mv2.webp" alt="" />
      </section>
      <footer>
        <p>© 2035 by Odam Lviran. Powered and secured by Wix</p>
        <div>
          <img src="https://cdn3.iconfinder.com/data/icons/transparent-on-dark-grey/500/icon-02-512.png" alt="" />
          <img src="https://cdn-icons-png.flaticon.com/512/25/25384.png" alt="" />
          <img src="https://icons.veryicon.com/png/o/miscellaneous/template-4/twitter-165.png" alt="" />
          <img src="https://i.pinimg.com/564x/06/52/96/0652967dc7fe22992f34034f69b7d8f0.jpg" alt="" />
        </div>
      </footer>
    </div>
  );
}

export default App;
