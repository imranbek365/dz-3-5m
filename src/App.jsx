import { List } from "./List";
import { Box } from "./components/Box";
import picture from './images/picture.jpg';
import './index.css';

function App() {
  const arr = [
    {
      id: 1,
      title: 'Кремовый замок',
      description: 'Нежный крем любого цвета на выбор, вафельная основа',
      price: '150',
      picture: picture
    },
    {
      id: 2,
      title: 'Кремовый замок',
      description: 'Нежный крем любого цвета на выбор, вафельная основа',
      price: '150',
      picture: picture
    },
    {
      id: 3,
      title: 'Кремовый замок',
      description: 'Нежный крем любого цвета на выбор, вафельная основа',
      price: '150',
      picture: picture
    },
    {
      id: 4,
      title: 'Кремовый замок',
      description: 'Нежный крем любого цвета на выбор, вафельная основа',
      price: '150',
      picture: picture
    },
  ];

  const arrTwo = [
    {
      id: 1,
      picture: picture
    },
    {
      id: 1,
      picture: picture
    },
    {
      id: 1,
      picture: picture
    },
    {
      id: 1,
      picture: picture
    },
    {
      id: 1,
      picture: picture
    },
    {
      id: 1,
      picture: picture
    },
  ]


  return (
    <div className="App">
      <List arr={arr}/>
      <div className="container">
      <div className="row last">
      {arrTwo.map((item) => {
        return <Box item={item} key={item.id}/>
      })}
      </div>
      </div>
      
    </div>
  )
}

export default App
