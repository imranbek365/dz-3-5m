import s from './Card.module.scss';

export const Card = (item) => {

    return (
        <div className={s.card}>
           <img src={item.picture} alt="" />
           <div className={s.box}>
           <h2>{item.title}</h2>
           <p>{item.description}</p>
           <span>{item.price} ₽/шт.</span>
           <button>заказать</button>
           </div>
        </div>
    )
}
