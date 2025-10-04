import React from "react";
import CakeCard from "../CakeCard/CakeCard";
import styles from "./CakesSection.module.scss";
import cake1 from "../../assets/cake1.jpg";
import cake2 from "../../assets/cake2.jpg";
import cake3 from "../../assets/cake3.jpg";

const cakes = [
  {
    image: cake1,
    title: "Классический чизкейк",
    description: "Лёгкий и нежный вкус для любого праздника",
    price: 450,
  },
  {
    image: cake2,
    title: "Шоколадный мусс",
    description: "Насыщенный вкус для истинных сладкоежек",
    price: 520,
  },
  {
    image: cake3,
    title: "Ягодный торт",
    description: "Свежие ягоды и сливочный крем",
    price: 490,
  },
];

const CakesSection = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Для любых событий и дорогих вам людей
      </h2>
      <div className={styles.cards}>
        {cakes.map((cake, i) => (
          <CakeCard
            key={i}
            image={cake.image}
            title={cake.title}
            description={cake.description}
            price={cake.price}
          />
        ))}
      </div>
    </section>
  );
};

export default CakesSection;

import React from "react";
import styles from "./OrdersSection.module.scss";
import order1 from "../../assets/order1.jpg";
import order2 from "../../assets/order2.jpg";
import order3 from "../../assets/order3.jpg";
import order4 from "../../assets/order4.jpg";

const OrdersSection = () => {
  const images = [order1, order2, order3, order4];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Сделали более <span>3.000 заказов</span> за 2 года
      </h2>
      <div className={styles.gallery}>
        {images.map((img, i) => (
          <img src={img} alt={`Order ${i + 1}`} key={i} />
        ))}
      </div>
    </section>
  );
};

import React from "react";
import CakesSection from "./components/CakesSection/CakesSection";
import OrdersSection from "./components/OrdersSection/OrdersSection";
import "./index.scss";

function App() {
  return (
    <>
      <CakesSection />
      <OrdersSection />
    </>
  );
}


