import logo from './logo.svg';
import './App.css';
import image from './images/Swami_Vivekananda.jpg';

function App() {
  let name = "VIVEKANANDA";
  let description = "Vivekananda; 12 January 1863 – 4 July 1902), born Narendra Nath Datta was an Indian Hindu monk and chief disciple of the 19th-century saint Ramakrishna. He was a key figure in the introduction of the Indian philosophies of Vedanta and Yoga to the Western world and is credited with raising interfaith awareness, bringing Hinduism to the status of a major world religion during the late 19th century. He was a major force in the revival of Hinduism in India, and contributed to the concept of nationalism in colonial India. Vivekananda founded the Ramakrishna Math and the Ramakrishna Mission. He is perhaps best known for his inspiring speech which began, “Sisters and brothers of America …,” in which he introduced Hinduism at the Parliament of the World’s Religions in Chicago in 1893.";
  return (
    <div className='card bg-secondary text-white m-5 p-3'>
    <div className='card-header bg-warning text-center' > <h1 >{name}</h1></div>
    <div className='card-body'> <img src={image} className="img-fluid" alt="Responsive image" style={{width : "100%"}}/>
        <p>{description}</p></div>
    <div className='card-footer'><img src="https://as1.ftcdn.net/v2/jpg/05/58/14/04/1000_F_558140475_x3rNw5q2fBWyYRRg7P2kdrp9rDml0hMF.jpg" className="img-fluid" alt="Responsive image" style={{width : "100%"}}/></div>
    </div>
  );
}

export default App;
